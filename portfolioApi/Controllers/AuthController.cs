using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Antiforgery;
using portfolioApi.Models;
using portfolioApi.DTOs;

namespace portfolioApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<User> _userManager;
    private readonly SignInManager<User> _signInManager;
    private readonly IAntiforgery _antiforgery;

    //ontvangt identity managers en antiforgery via DI
    public AuthController(
        UserManager<User> userManager,
        SignInManager<User> signInManager,
        IAntiforgery antiforgery)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _antiforgery = antiforgery;
    }

    //maakt een csrf-token aan voor de frontend
    [HttpGet("csrf")]
    [AllowAnonymous]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public IActionResult GetCsrfToken()
    {
        var tokens = _antiforgery.GetAndStoreTokens(HttpContext);

        return Ok(new
        {
            token = tokens.RequestToken
        });
    }

    //registreert een nieuwe gebruiker
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        //maakt een nieuwe gebruiker aan
        var user = new User
        {
            UserName = dto.Email,
            Email = dto.Email
        };

        //slaat de gebruiker op in de db
        var result = await _userManager.CreateAsync(
            user, dto.Password);

        //controleert of registratie is gelukt
        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        //geeft de gebruiker de rol gast
        var roleResult = await _userManager.AddToRoleAsync(
            user, "Gast");

        //controleert of roltoekenning is gelukt
        if (!roleResult.Succeeded)
        {
            //probeert het aangemaakte account te verwijderen
            var deleteResult = await _userManager.DeleteAsync(user);

            //controleert of het verwijderen is gelukt
            if (!deleteResult.Succeeded)
            {
                return StatusCode(500, "Account verwijderen mislukt");
            }

            return StatusCode(500, "Roltoekenning mislukt");
        }

        //registratie succesvol
        return Ok("Registratie gelukt");
    }

    //laat een gebruiker inloggen
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        //gebruikt cookies voor het inloggen
        _signInManager.AuthenticationScheme =
            IdentityConstants.ApplicationScheme;

        //controleert email en wachtwoord
        var result = await _signInManager.PasswordSignInAsync(
            dto.Email,
            dto.Password,
            isPersistent: false,
            lockoutOnFailure: true);

        //controleert of het inloggen is gelukt
        if (!result.Succeeded)
        {
            return Unauthorized("Ongeldige inloggegevens");
        }

        //login succesvol
        return Ok("Login gelukt");
    }

    //haalt de ingelogde gebruiker op
    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        //haalt de huidige gebruiker op via identity
        var user = await _userManager.GetUserAsync(User);

        //controleert of de gebruiker bestaat
        if (user == null)
        {
            return Unauthorized();
        }

        //haalt de rollen van de gebruiker op
        var roles = await _userManager.GetRolesAsync(user);

        //geeft email en rollen terug
        return Ok(new
        {
            email = user.Email,
            roles = roles
        });
    }

    //laat de gebruiker uitloggen
    [Authorize]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        //gebruikt het identity-cookie schema
        _signInManager.AuthenticationScheme =
            IdentityConstants.ApplicationScheme;

        //meldt de gebruiker af
        await _signInManager.SignOutAsync();

        //uitloggen succesvol
        return Ok("Uitloggen gelukt");
    }
}