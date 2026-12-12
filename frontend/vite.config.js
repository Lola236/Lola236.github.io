import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

//configuratie van vite
export default defineConfig({
    plugins: [react()],

    //stuurt api-verzoeken door naar de backend
    server: {
        proxy: {
            '/api': {
                target: 'http://localhost:5119',
                changeOrigin: true
            }
        }
    }
})