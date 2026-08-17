import { createObjectViewer } from "./renderer.js";

export function createJWTPlayground(config) {
    const headerViewer = createObjectViewer(config.headerViewer);
    const bodyViewer = createObjectViewer(config.bodyViewer);

    const InputsEl = getInputs(config.inputsIDs);

    function getInputs(inputs = {}) {
        const elements = {};
        for (const key in inputs) {
            const value = inputs[key];
            elements[key] = document.getElementById(value);
        }
        return elements;
    }
    function getData() {
        if (config.mapInputs) {

            return config.mapInputs(InputsEl);;
        }
    }
    function decodeJWT(token, part) {
        try {
            const parts = token.split('.');

            if (parts.length !== 3) {
                throw new Error('Token inválido: no tiene 3 partes');
            }

            const payload = parts[part];

            let base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
            while (base64.length % 4) {
                base64 += '=';
            }

            const decoded = atob(base64);

            const jsonPayload = decodeURIComponent(
                decoded
                    .split('')
                    .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                    .join('')
            );

            return JSON.parse(jsonPayload);

        } catch (err) {
            console.warn('Error decodificando JWT:', err.message);
            return {};
        }
    }
    async function submit() {
        const data = getData();

        let header = {};
        let body = {};

        try {
            header = decodeJWT(data.jwt, 0);
            if (Object.keys(header).length === 0) {
                throw new Error("Header vacío o corrupto");
            }
            headerViewer.render(header);
           } catch (err) {
            console.warn("Error decodificando header:", err.message);
            headerViewer.render(
                { error: "No se pudo decodificar el header" },
                0,
                true
            );
        }
        try {
            body = decodeJWT(data.jwt, 1);
            if (Object.keys(body).length === 0) {
                throw new Error("Body vacío o corrupto");
            }
            bodyViewer.render(body);
        } catch (err) {
            console.warn("Error decodificando body:", err.message);
            bodyViewer.render(
                { error: "No se pudo decodificar el body" },
                0,
                true
            );
        }
    }

    function init() {
        config.submitBtn.onclick = submit;
        config.onInit({ ...InputsEl });

    }

    return { init };
}