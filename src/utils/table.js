import { ref, computed, onMounted } from "vue";
import {closeSession} from "@/utils/close_session.js";
import {useRouter} from "vue-router";
import {API_PATH} from "@/utils/app.js";

export function useTable(props) {
    const rows = ref([]);
    const totalCount = ref(0);
    const page = ref(1);
    const loading = ref(false);
    const error = ref(null);

    function authHeaders() {
        const token = localStorage.getItem("jwt");
        return token
            ? { Authorization: token, "Content-Type": "application/json" }
            : { "Content-Type": "application/json" };
    }

    const totalPages = computed(() =>
        Math.max(1, Math.ceil(totalCount.value / props.pageSize))
    );

    const pages = computed(() =>
        Array.from({ length: totalPages.value }, (_, i) => i + 1)
    );

    async function fetchPage() {
        loading.value = true;
        error.value = null;

        const offset = (page.value - 1) * props.pageSize;

        try {
            const [rowsRes, countRes] = await Promise.all([
                fetch(`${API_PATH}/hits?limit=${props.pageSize}&offset=${offset}`, {
                    headers: authHeaders(),
                }),
                fetch(`${API_PATH}/hits/amount`, {
                    headers: authHeaders(),
                }),
            ]);

            let data = await rowsRes.json();

            if (!rowsRes.ok) {
                if (data.message === "TOKEN_HAS_EXPIRED") {
                    await closeSession(useRouter());
                    return;
                }
            }
            if (!countRes.ok) {
                if (data.message === "TOKEN_HAS_EXPIRED") {
                    await closeSession(useRouter());
                    return;
                }
            }

            const rowsData = await rowsRes.json();
            const countData = await countRes.json();

            rows.value = rowsData.hits;
            totalCount.value = countData.amount;
        } catch (e) {
            console.error(e);
            error.value = e.message ?? "Неизвестная ошибка";
        } finally {
            loading.value = false;
        }
    }

    function goToPage(p) {
        if (p < 1 || p > totalPages.value || p === page.value) return;
        page.value = p;
        fetchPage();
    }

    onMounted(fetchPage);

    return {
        rows,
        totalCount,
        page,
        loading,
        error,
        totalPages,
        pages,
        goToPage,
        fetchPage,
    };
}
