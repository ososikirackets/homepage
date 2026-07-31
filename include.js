// 指定した要素に外部HTMLパーツを読み込む
// パーツ内の {{root}} は、ページの階層に応じたルートパスに置き換える
async function includeHTML() {
    const root = document.body.dataset.root || "./"
    const targets = document.querySelectorAll("[data-include]")

    await Promise.all(
        Array.from(targets).map(async (el) => {
            const file = el.getAttribute("data-include")
            const res = await fetch(file)
            let html = res.ok ? await res.text() : "読み込みに失敗しました: " + file
            html = html.split("{{root}}").join(root)
            el.innerHTML = html
        }),
    )

    // 現在のページに合わせてナビの active 表示を切り替える
    const currentPage = document.body.dataset.page
    if (currentPage) {
        const link = document.querySelector(`nav a[data-page="${currentPage}"]`)
        if (link) link.classList.add("active")
    }
}

document.addEventListener("DOMContentLoaded", includeHTML)
