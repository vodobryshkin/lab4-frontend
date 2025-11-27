import { toast } from "vue3-toastify";
import { ref } from "vue";
import {validateR} from "@/utils/canvas.js";

export const API_PATH = "http://localhost:8080/lab4-backend-1.0-SNAPSHOT/api/v1";

function validateNumber(potNumber) {
    const str = String(potNumber).trim().replace(",", ".");
    console.log("validateNumber:", str);
    console.log(/^-?\d+(\.\d+)?$/.test(str));

    if (!/^-?\d+(\.\d+)?$/.test(str)) {
        return "IS_NOT_A_NUMBER";
    }

    const number = Number(str);

    if (number <= -3 || number >= 5) {
        return "IS_NOT_IN_RANGE";
    }
    return "OK";
}

function showCorrectToast(dict) {
    if (dict.x === "OK" && dict.y === "OK" && dict.r === "OK") {
        toast.success("Запрос отправлен");
        return true;
    }

    if (dict.x === "IS_NOT_A_NUMBER") {
        toast.error("X не является числом");
    } else if (dict.x === "IS_NOT_IN_RANGE") {
        toast.error("X не входит в промежуток (-3 .. 5)");
    }

    if (dict.y === "IS_NOT_A_NUMBER") {
        toast.error("Y не является числом");
    } else if (dict.y === "IS_NOT_IN_RANGE") {
        toast.error("Y не входит в промежуток (-3 .. 5)");
    }

    if (dict.r === "IS_NOT_A_NUMBER") {
        toast.error("R не является числом");
    } else if (dict.r === "IS_NOT_IN_RANGE") {
        toast.error("R не входит в промежуток (1 .. 5)");
    }

    return false;
}

function validateCoordinatesForm(form) {
    let dict;

    if (form.full) {
        dict = {
            x: validateNumber(form.x),
            y: validateNumber(form.y),
            r: validateR(form.r),
        };
    } else {
        dict = {
            x: "OK",
            y: "OK",
            r: validateNumber(form.r),
        };
    }

    return showCorrectToast(dict);
}

export const loading = ref(false);

export const handleSubmit = async (form) => {
    loading.value = true;
    let success = false;

    if (validateCoordinatesForm(form)) {
        try {
            const response = await fetch(API_PATH + "/hits/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": localStorage.getItem("jwt"),
                },
                body: JSON.stringify(form),
            });

            if (response.ok) {
                success = true;
            }

        } catch (e) {
            console.error(e);
        } finally {
            loading.value = false;
        }
    } else {
        loading.value = false;
    }

    return success;
};
