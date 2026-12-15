[1mdiff --git a/.github/workflows/ci-cd.yml b/.github/workflows/ci-cd.yml[m
[1mindex ec25ae4..9c42c9e 100644[m
[1m--- a/.github/workflows/ci-cd.yml[m
[1m+++ b/.github/workflows/ci-cd.yml[m
[36m@@ -165,7 +165,7 @@[m [mjobs:[m
           az containerapp ingress enable \[m
             -g "$RESOURCE_GROUP" \[m
             -n "$API_APP" \[m
[31m-            --type internal \[m
[32m+[m[32m            --type external \[m
             --target-port 8080 \[m
             --transport auto \[m
             --output none[m
[36m@@ -174,6 +174,7 @@[m [mjobs:[m
             -g "$RESOURCE_GROUP" \[m
             -n "$API_APP" \[m
             --image "$ACR_LOGIN_SERVER/portfolio-api:$GITHUB_SHA" \[m
[32m+[m[32m            --set-env-vars "ASPNETCORE_FORWARDEDHEADERS_ENABLED=true" \[m
             --output none[m
 [m
       #werkt de frontend bij met de nieuwe image[m
[1mdiff --git a/frontend/src/pages/whoami.jsx b/frontend/src/pages/whoami.jsx[m
[1mindex 3bbf991..b0ed587 100644[m
[1m--- a/frontend/src/pages/whoami.jsx[m
[1m+++ b/frontend/src/pages/whoami.jsx[m
[36m@@ -96,7 +96,7 @@[m [mexport default function WhoAmI() {[m
                     <h2>Over mij</h2>[m
 [m
                     <p>[m
[31m-                        Mijn naam is Lola Lin, ik ben 20 jaar oud en kom uit Rotterdam.[m
[32m+[m[32m                        Mijn naam is Lola Lin, ik ben 21 jaar oud en kom uit Rotterdam.[m
                         In mijn vrije tijd vind ik het leuk om te gamen, bakken en reizen.[m
                         Ik vind het vooral leuk om nieuwe plekken te ontdekken en tijd door[m
                         te brengen met vrienden en familie.[m
[1mdiff --git a/index.html b/index.html[m
[1mindex 5f10f1a..717b9ad 100644[m
[1m--- a/index.html[m
[1m+++ b/index.html[m
[36m@@ -60,7 +60,7 @@[m
                 <h2>Over mij</h2>[m
 [m
                 <p>[m
[31m-                    Mijn naam is Lola Lin, ik ben 20 jaar oud en kom uit Rotterdam.[m
[32m+[m[32m                    Mijn naam is Lola Lin, ik ben 21 jaar oud en kom uit Rotterdam.[m
                     In mijn vrije tijd vind ik het leuk om te gamen, bakken en reizen.[m
                     Ik vind het vooral leuk om nieuwe plekken te ontdekken en tijd door[m
                     te brengen met vrienden en familie.[m
