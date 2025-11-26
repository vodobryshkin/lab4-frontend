import {toast} from "vue3-toastify";
import {ref} from "vue";

export function handleAjaxResponse(responseData) {
    if (responseData.code !== 200) {
        switch (responseData.message) {
            case "INCORRECT_USERNAME":
                toast.error("Пользователя с таким логином не существует");
                return;
            case "INCORRECT_PASSWORD":
                toast.error("Введённый пароль неверный");
                return;
            case "USER_ALREADY_EXISTS":
                toast.error("Пользователь с таким логином уже существует");
                return;
            case "VALIDATION_ERROR": {
                handleValidationError(responseData);
                return;
            }
        }
    }
    toast("Запрос успешно выполнен.")
}

export function handleValidationError(responseData) {
    const errors = responseData.validation_errors || [];

    for (const err of errors) {
        if (err.description === "USERNAME_MUST_NOT_BE_EMPTY") {
            toast.error("Логин не может быть пустым");
        } else if (err.description === "USERNAME_MUST_BE_BETWEEN_6_AND_30_SYMBOLS") {
            toast.error("Логин должен быть от 6 до 30 символов");
        } else if (err.description === "USERNAME_CAN_ONLY_CONTAIN_LATIN_LETTERS_AND_NUMBERS") {
            toast.error("Логин может содержать только латинские буквы и цифры");
        } else if (err.description === "PASSWORD_MUST_BE_8_TO_20_CHARACTERS_AND_CONTAIN_ONLY_ASCII_SYMBOLS") {
            toast.error("Пароль должен содержать от 8 до 20 символов и содержать только символы ASCII");
        } else if (err.description === "PASSWORD_MUST_NOT_BE_EMPTY") {
            toast.error("Пароль не может быть пустым");
        }
    }
}

export function validateAuthForm(form) {
    let validationData = {
        code: 200,
        message: "OK",
        validation_errors: []
    };

    if (form.username.length === 0) {
        validationData.validation_errors.push({
            description: "USERNAME_MUST_NOT_BE_EMPTY"
        });
    }

    if (form.username.length < 6 || form.username.length > 30) {
        validationData.validation_errors.push({
            description: "USERNAME_MUST_BE_BETWEEN_6_AND_30_SYMBOLS"
        });
    }

    if (!/^[A-Za-z0-9]+$/.test(form.username)) {
        validationData.validation_errors.push({
            description: "USERNAME_CAN_ONLY_CONTAIN_LATIN_LETTERS_AND_NUMBERS"
        });
    }

    if (form.password.length === 0) {
        validationData.validation_errors.push({
            description: "PASSWORD_MUST_BE_8_TO_20_CHARACTERS_AND_CONTAIN_ONLY_ASCII_SYMBOLS"
        });
    }

    if (
        form.password.length < 8 ||
        form.password.length > 20 ||
        !/^[\x20-\x7E]+$/.test(form.password)
    ) {
        validationData.validation_errors.push({
            description: "PASSWORD_MUST_BE_8_TO_20_CHARACTERS_AND_CONTAIN_ONLY_ASCII_SYMBOLS"
        });
    }

    if (validationData.validation_errors.length > 0) {
        validationData.code = 422;
        validationData.message = "VALIDATION_ERROR";
    }

    return validationData;
}

const link = "http://localhost:8080/lab4-backend-1.0-SNAPSHOT/api/v1"

const loading = ref(false);

export const handleSubmit = async (props, authForm, router) => {
    loading.value = true;

    if (props.forWhat === 'register') {
        const validationData = validateAuthForm(authForm);

        if (validationData.validation_errors.length > 0) {
            handleValidationError(validationData);
            return;
        }
    }

    try {
        const response = await fetch(link + "/auth/" + props.forWhat, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(authForm),
        });

        const data = await response.json();

        handleAjaxResponse(data);

        if (response.ok) {
            localStorage.setItem("jwt", JSON.stringify(response.headers.get("Authorization")));
            router.push("/app");
        }

    } catch (e) {
        console.error(e);
    } finally {
        loading.value = false;
    }
};