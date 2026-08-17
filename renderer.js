export function createObjectViewer(container) {


    const rowTemplate = document.getElementById("row-template");
    const nestedTemplate = document.getElementById("nested-template");

    const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

    function getType(value) {
        if (value === null) return "null";
        if (Array.isArray(value)) return "array";
        return typeof value;
    }

    function createRow({ key, value, isGroup }) {

        const fragment = rowTemplate.content.cloneNode(true);
        const row = fragment.querySelector(".item");

        const keyEl = row.querySelector(".key");
        const valueEl = row.querySelector(".value");
        const copyBtn = row.querySelector(".copy");
        const expandBtn = row.querySelector(".expand");

        keyEl.textContent = key;

        const type = getType(value);

        if (isGroup) {
            valueEl.textContent = type === "array" ? "[...]" : "{...}";
            valueEl.classList.add(type);

            expandBtn.classList.remove("hidden");
        } else {
            valueEl.textContent = value === null ? "null" : String(value);
            valueEl.classList.add(type);

            if (type === "boolean") {
                valueEl.classList.add(String(value));
            }

            expandBtn.remove();
        }

        copyBtn.onclick = async () => {
            await navigator.clipboard.writeText(
                isGroup ? JSON.stringify(value, null, 2) : String(value)
            );

            copyBtn.textContent = "✓";
            setTimeout(() => (copyBtn.textContent = "⧉"), 800);
        };

        return { row, expandBtn };
    }


    function createNestedContainer() {
        const fragment = nestedTemplate.content.cloneNode(true);
        return fragment.querySelector(".nested");
    }


   
    function renderValue(value, parentKey = "") {

        const fragment = document.createDocumentFragment();

        if (Array.isArray(value)) {
            value.forEach((v, i) => {
                const key = `${parentKey}[${i}]`;
                appendItem(fragment, key, v);
            });

        } else if (isObject(value)) {
            Object.entries(value).forEach(([k, v]) => {
                const key = parentKey ? `${parentKey}.${k}` : k;
                appendItem(fragment, key, v);
            });
        }

        return fragment;
    }


    function appendItem(container, key, value) {

        const isGroup = isObject(value) || Array.isArray(value);

        const { row, expandBtn } = createRow({ key, value, isGroup });

        container.appendChild(row);

        if (isGroup) {
            const nested = createNestedContainer();
            nested.appendChild(renderValue(value, key));
            expandBtn.onclick = () => {
                nested.classList.toggle("hidden");
                expandBtn.textContent =
                    nested.classList.contains("hidden") ? "▶" : "▼";
            };

            container.appendChild(nested);
        }
    }


    return {
        render: (obj, statusCode, isError = false) => {
            container.innerHTML = "";
            container.classList.toggle("error", isError);
            container.classList.toggle("success", !isError);
            if (statusCode) {
                const p = document.createElement("p");
                p.textContent = `Code: ${statusCode}`;

                container.appendChild(p);
            }
            container.appendChild(renderValue(obj));
        },
        loading: () => {
            container.textContent = "Cargando...";
        }
    };
}