
function changeLimit(value) {
    const params = new URLSearchParams(window.location.search);

    params.set("limit", value);
    params.set("page", 1); // reinicia a página 1

    window.location.search = params.toString();
}
