import { httpRequest } from "./http.js";
import { createObjectViewer } from "./renderer.js";

export function createForm(config) {
    const viewer = createObjectViewer(config.responseEl);
    const paramsInputsEl = getInputs(config.inputsIDs.params);
    const headerInputsEl = getInputs(config.inputsIDs.headers);
    const bodyInputsEl = getInputs(config.inputsIDs.body);

    function getInputs(inputs = {}) {
        const elements = {};
        for (const key in inputs) {
            const value = inputs[key];
            elements[key] = document.getElementById(value);
        }
        return elements;
    }
    function fixMethod() {
        config.methodEl.value = config.correctMethod;
    }
    function fixContentType() {
        config.contentTypeEl.value = config.correctContentType;
    }
    function getBody() {
        if (config.mapBodyInputs) {
            return config.mapBodyInputs(bodyInputsEl);
        }
    }
    function getHeader() {
        if (config.mapHeadersInputs) {
            return config.mapHeadersInputs(headerInputsEl);
        }
    }
    function getParams() {
        if (config.mapParamsInputs) {
            const params = config.mapParamsInputs(paramsInputsEl);

            return Object.values(params)
                .map(v => encodeURIComponent(v))
                .join("/")
                .replace(/^/, "/");
        }
        return "";
    }
    async function submit() {
        viewer.loading();

        try {
            const { data, status } = await httpRequest({
                url: config.url + getParams(),
                header: getHeader(),
                method: config.methodEl.value,
                body: getBody()
            });

            viewer.render(data, status);
        } catch (err) {
            viewer.render(err.data || { message: err.message }, err.status || 500, true);
        }
    }
    function init() {
        config.submitBtn.onclick = submit;
        config.fixMethodBtn.onclick = fixMethod;
        config.onInit({ ...headerInputsEl, ...bodyInputsEl, ...paramsInputsEl });

    }
    return { init };
}