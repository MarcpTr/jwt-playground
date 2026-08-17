import { createForm } from "./authForms.js";
import { createJWTPlayground } from "./jwtPlayground.js";
const registerForm = createForm({
    url: "https://jwt.marcpericot.es/api/auth/register",
    correctMethod: "POST",
    methodEl: document.getElementById("registerMethod"),
    correctContentType: "application/json",
    contentTypeEl: document.getElementById("registerContentType"),
    fixContentTypeBtn: document.getElementById("registerFixContentType"),

    responseEl: document.getElementById("registerResponse"),
    submitBtn: document.getElementById("registerSubmit"),
    fixMethodBtn: document.getElementById("registerFixMethod"),
    inputsIDs: {
        body: {
            username: "registerUsername",
            email: "registerEmail",
            password: "registerPassword"
        }
    },

    mapBodyInputs: (inputsEl) => ({
        username: inputsEl.username.value.trim(),
        email: inputsEl.email.value.trim(),
        password: inputsEl.password.value.trim()
    }),
    onInit: (inputsEl) => {
        document.getElementById("registerGenerate").onclick = () => {
            const r = Math.random().toString(36).slice(2, 7);

            inputsEl.username.value = `user_${r}`;
            inputsEl.email.value = `test_${r}@example.com`;
            inputsEl.password.value = "123456Ad!";
        };

        document.getElementById("registerCorruptUsername").onclick = () => {
            inputsEl.username.value = "user_123!";
        };

        document.getElementById("registerCorruptEmail").onclick = () => {
            inputsEl.email.value = "invalidemail.com";
        };

        document.getElementById("registerCorruptPassword").onclick = () => {
            inputsEl.password.value = "123";
        };

        bindCopy("registerCopyUsername", inputsEl.username);
        bindCopy("registerCopyEmail", inputsEl.email);
        bindCopy("registerCopyPassword", inputsEl.password);

        bindPaste("registerPasteUsername", inputsEl.username);
        bindPaste("registerPasteEmail", inputsEl.email);
        bindPaste("registerPastePassword", inputsEl.password);
    }
});


const loginForm = createForm({
    url: "https://jwt.marcpericot.es/api/auth/login",
    correctMethod: "POST",
    methodEl: document.getElementById("loginMethod"),
    responseEl: document.getElementById("loginResponse"),
    submitBtn: document.getElementById("loginSubmit"),
    fixMethodBtn: document.getElementById("loginFixMethod"),

    inputsIDs: {
        body: {
            user: "loginUser",
            password: "loginPassword"
        }
    },


    mapBodyInputs: (inputsEl) => ({
        usernameOrEmail: inputsEl.user.value.trim(),
        password: inputsEl.password.value.trim()
    }),

    onInit: (inputsEl) => {
        bindCopy("loginCopyUser", inputsEl.user);
        bindCopy("loginCopyPassword", inputsEl.password);

        bindPaste("loginPasteUser", inputsEl.user);
        bindPaste("loginPastePassword", inputsEl.password);
    }
});
const sessionsForm = createForm({
    url: "https://jwt.marcpericot.es/api/sessions",
    correctMethod: "GET",
    methodEl: document.getElementById("sessionsMethod"),
    responseEl: document.getElementById("sessionsResponse"),
    submitBtn: document.getElementById("sessionsSubmit"),
    fixMethodBtn: document.getElementById("sessionsFixMethod"),

    inputsIDs: {
        headers: {
            Authorization: "accessTokenSessions",
        }
    },

    mapHeadersInputs: (inputsEl) =>
    ({
        Authorization: "Bearer " + inputsEl.Authorization.value,
    }),

    onInit: (inputsEl) => {
        bindCopy("accessCopySessions", inputsEl.Authorization);
        bindPaste("accessPasteSessions", inputsEl.Authorization);
    },
});
const deleteSessionForm = createForm({
    url: "https://jwt.marcpericot.es/api/sessions",
    correctMethod: "DELETE",
    methodEl: document.getElementById("deleteSessionMethod"),
    responseEl: document.getElementById("deleteSessionsResponse"),
    submitBtn: document.getElementById("deleteSessionsSubmit"),
    fixMethodBtn: document.getElementById("deleteSessionFixMethod"),

    inputsIDs: {
        headers: {
            Authorization: "accessTokenDeleteSessions",
        },
        params: {
            idSession: "idSessionDeleteSessions"
        }
    },
    mapHeadersInputs: (inputsEl) =>
    ({
        Authorization: "Bearer " + inputsEl.Authorization.value,
    }),
    mapParamsInputs: (inputsEl) => ({
        idSession: inputsEl.idSession.value
    }),
    onInit: (inputsEl) => {
        bindCopy("idSessionCopyDeleteSessions", inputsEl.idSession);
        bindPaste("idSessionPasteDeleteSessions", inputsEl.idSession);
        bindCopy("accessCopyDeleteSessions", inputsEl.Authorization);
        bindPaste("accessPasteDeleteSessions", inputsEl.Authorization);
    },
});
const deleteAllSessionsForm = createForm({
    url: "https://jwt.marcpericot.es/api/sessions",
    correctMethod: "DELETE",
    methodEl: document.getElementById("deleteAllSessionsMethod"),
    responseEl: document.getElementById("deleteAllSessionsResponse"),
    submitBtn: document.getElementById("deleteAllSessionsSubmit"),
    fixMethodBtn: document.getElementById("deleteSessionFixMethod"),

    inputsIDs: {
        headers: {
            Authorization: "accessTokenDeleteAllSessions",
        }
    },

    mapHeadersInputs: (inputsEl) =>
    ({
        Authorization: "Bearer " + inputsEl.Authorization.value,
    }),

    onInit: (inputsEl) => {
        bindCopy("accessCopyDeleteAllSessions", inputsEl.Authorization);
        bindPaste("accessPasteDeleteAllSessions", inputsEl.Authorization);
    },
});

const refreshForm = createForm({
    url: "https://jwt.marcpericot.es/api/auth/refresh",
    correctMethod: "GET",
    methodEl: document.getElementById("refreshMethod"),
    responseEl: document.getElementById("refreshResponse"),
    submitBtn: document.getElementById("refreshSubmit"),
    fixMethodBtn: document.getElementById("refreshFixMethod"),

    inputsIDs: {
        body: {
            refreshToken: "refreshToken"
        }
    },

    mapBodyInputs: (inputsEl) => ({
        refreshToken: inputsEl.refreshToken.value.trim(),
    }),

    onInit: (inputsEl) => {
        bindCopy("refreshCopyRefreshToken", inputsEl.refreshToken);
        bindPaste("refreshPasteRefreshToken", inputsEl.refreshToken);
    }
});
const createNoteForm = createForm({
    url: "https://jwt.marcpericot.es/api/notes",
    correctMethod: "POST",
    methodEl: document.getElementById("createNoteMethod"),
    responseEl: document.getElementById("createNoteResponse"),
    submitBtn: document.getElementById("createNoteSubmit"),
    fixMethodBtn: document.getElementById("createNoteFixMethod"),

    inputsIDs: {
        body: {
            title: "titleCreateNote",
            content: "contentCreateNote"
        }
        ,
        headers: {
            Authorization: "accessTokenCreateNote",
        }

    },
    mapBodyInputs: (inputsEl) =>
    ({
        title: inputsEl.title.value.trim(),
        content: inputsEl.content.value.trim(),

    }),
    mapHeadersInputs: (inputsEl) =>
    ({
        Authorization: "Bearer " + inputsEl.Authorization.value,
    })
    ,
    onInit: (inputsEl) => {
        bindCopy("accessCopyCreateNote", inputsEl.Authorization);
        bindPaste("accessPasteCreateNote", inputsEl.Authorization);

        bindCopy("titleCopyCreateNote", inputsEl.title);
        bindPaste("titlePasteCreateNote", inputsEl.title);

        bindCopy("contentCopyCreateNote", inputsEl.content);
        bindPaste("contentPasteCreateNote", inputsEl.content);
    }
});

const getNotesForm = createForm({
    url: "https://jwt.marcpericot.es/api/notes",
    correctMethod: "GET",
    methodEl: document.getElementById("getNotesMethod"),
    responseEl: document.getElementById("getNotesResponse"),
    submitBtn: document.getElementById("getNotesSubmit"),
    fixMethodBtn: document.getElementById("getNotesFixMethod"),

    inputsIDs: {
        headers: {
            Authorization: "accessTokenGetNotes",
        }
    },

    mapHeadersInputs: (inputsEl) =>
    ({
        Authorization: "Bearer " + inputsEl.Authorization.value,
    })
    ,
    onInit: (inputsEl) => {
        bindCopy("accessCopyGetNotes", inputsEl.Authorization);
        bindPaste("accessPasteGetNotes", inputsEl.Authorization);
    },

});

const jwtPlayground = createJWTPlayground({
    headerViewer: document.getElementById("decodedHeader"),
    bodyViewer: document.getElementById("decodedBody"),
    submitBtn: document.getElementById("jwtPlaygroundSubmit"),

    inputsIDs: {
        jwt: "jwtText"
    },

    mapInputs: (inputsEl) =>
    ({
        jwt: inputsEl.jwt.value.trim(),
    })
    ,
    onInit: (inputsEl) => {
        bindCopy("JWTCopy", inputsEl.jwt);
        bindPaste("JWTPaste", inputsEl.jwt);
    },

});
function bindCopy(buttonId, input) {
    document.getElementById(buttonId).onclick = () => {
        navigator.clipboard.writeText(input.value.trim());
    };
}

function bindPaste(buttonId, input) {
    document.getElementById(buttonId).onclick = async () => {
        try {
            const text = await navigator.clipboard.readText();
            input.value = text;
        } catch (err) {

        }
    };
}
registerForm.init();
loginForm.init();
sessionsForm.init();
deleteAllSessionsForm.init();
deleteSessionForm.init();
refreshForm.init();
createNoteForm.init();
getNotesForm.init();
jwtPlayground.init();
