const games = [
    {
        image: "image/tsumiki.png",
        title: "ツミキの倫理",
        year: "2026",
        creator: "いぽた、梅雨酒",
        html: `
            <p>部屋を片付けるパズルゲームです。</p>
            <a href="https://ososikirackets.itch.io/tsumiki" target="_blank">Play(スマホ/PC向け)</a>
        `,
    },
    {
        image: "image/Pentamond3Thumbnail.png",
        title: "Pentamond3",
        year: "2026",
        creator: "梅雨酒",
        html: `
            あのPentamondが遊びやすくなって帰ってきた！！
            様々な便利機能やチュートリアルの追加！
            ブロックを並べて様々な役を作り、最後まで生き残ろう！
            <sapn style=\"color: red\">難しいのでチュートリアル（養成所）推奨</sapn>
            コントローラー対応

            <a href="https://kishunankoubai.github.io/Pentamond/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/tsd.png",
        title: "The Scattered Days!",
        year: "2026",
        creator: "いぽた",
        html: `
            <p>弾幕6作目</p>
            <a href="https://ososikirackets.itch.io/the-scattered-days" target="_blank">Play(スマホ/PC向け)</a>
        `,
    },
    {
        image: "image/MekakureThumbnail.png",
        title: "メカクレ",
        year: "2026",
        creator: "梅雨酒",
        html: `
            しずかに移動してゴールを目指そう！

            シンプルな脱出アクションゲーム。
            コントローラー対応
            最初以外マウス操作不要

            <a href="https://kishunankoubai.github.io/Mekakure/" target="_blank">Play(PC向け)</a>

        `,
    },
    {
        image: "image/tvd.png",
        title: "The Vectorized Days! (Tentative)",
        year: "2026",
        creator: "いぽた",
        html: `
            <p>弾幕5作目(仮) ⋂ Vector Space 3作目</p>
            <a href="https://ipotazero.github.io/The-Vectorized-Days/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/vec4.png",
        title: "V*ector Space",
        year: "2026",
        creator: "いぽた、梅雨酒",
        html: `
            <p>Vector Space 2作目</p>
            <a href="https://kishunankoubai.github.io/V-ectorSpace/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/tnd2.png",
        title: "The Noisy Days!",
        year: "2026",
        creator: "いぽた、梅雨酒",
        html: `
            <p>弾幕4作目</p>
            <a href="https://ososikirackets.itch.io/the-noisy-days" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/musubigami.png",
        title: "ムスビガミ",
        year: "2026",
        creator: "いぽた、梅雨酒",
        html: `
            <p>一筆書きのゲーム。</p>
            <a href="https://ipotazero.github.io/musubigami/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/world.png",
        title: "世界が滅ばない理由。",
        year: "2026",
        creator: "梅雨酒",
        html: `
            <p>世界が滅ばない理由を探すポエティックな論理パズル。</p>
            <a href="https://kishunankoubai.github.io/WhyTheWorldWillNotEnd/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/maze.png",
        title: "MazeMemoirs",
        year: "2026",
        creator: "梅雨酒",
        html: `
            <p>迷路をさまよいながら記憶を取り戻すゲームです。</p>
            <a href="https://kishunankoubai.github.io/MazeMemoirs/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/hitoyashiki.png",
        title: "ひとやしきの魔女",
        year: "2025",
        creator: "いぽた、梅雨酒",
        html: `
            <p>魔法のかかった屋敷に閉じ込められた主人公がパズルを解いて脱出を試みるゲーム。</p>
            <a href="https://ipotazero.github.io/witch-of-the-monocular/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/illuminate-beat.png",
        title: "Illuminate Beat",
        year: "2025",
        creator: "梅雨酒",
        html: `
            <p>机ドラムをイメージしたリズムゲームです<br>両手を使ってひたすらにリズムを刻み続けよう</p>
            <a href="https://kishunankoubai.github.io/IlluminateBeat/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/with-yignwi.png",
        title: "風呂なし、屋根なし、地獄行き。",
        year: "2025",
        creator: "いぽた、梅雨酒",
        html: `
            <p>ひっくり返すパズル第二弾。</p>
            <a href="https://ipotazero.github.io/With-Yignwi/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/lights-out.png",
        title: "lights-out-generator",
        year: "2025",
        creator: "いぽた",
        html: `
            <p>研究用ライツアウト</p>
            <a href="https://ipotazero.github.io/lights-out-generator/" target="_blank">Play(PC/スマホ向け)</a>
        `,
    },
    {
        image: "image/pentamond2.png",
        title: "Pentamond2",
        year: "2025",
        creator: "梅雨酒",
        html: `
            <p>あのPentamondが進化した！
            複数人対戦、強化された演出、新たなBGM……
            三角を並べて、最強のPentamondプレイヤーになろう！</p>
            <a href="https://kishunankoubai.github.io/Pentamond2/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/doughnut.png",
        title: "マグカップ、またはドーナツ。若しくは私。",
        year: "2025",
        creator: "いぽた",
        html: `
            <p>ひっくり返すパズル</p>
            <a href="https://ipotazero.github.io/doughnut/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/mind-sweeper.png",
        title: "まいんどすいーぱー",
        year: "2024",
        creator: "いぽた、梅雨酒",
        html: `
            <p>ひねくれ者が嫌なことを忘れるのを手伝うゲーム</p>
            <a href="https://ipotazero.github.io/mind-sweeper/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/ttd.png",
        title: "The Twilight Days!",
        year: "2026",
        creator: "いぽた",
        html: `
            <p>
                弾幕3作目、納得はいかなかった。
                <a href="https://ososikirackets.itch.io/the-twilight-days" target="_blank">Play(PC向け)</a>
            </p>
        `,
    },
    {
        image: "image/vec2.png",
        title: "Vector Space",
        year: "2024",
        creator: "いぽた、梅雨酒",
        html: `
            <p>2D慣性アクションゲーム</p>
            <a href="https://ipotazero.github.io/vector-space/" target="_blank">Play(PC向け)</a>

        `,
    },
    {
        image: "image/pentamond.png",
        title: "Pentamond",
        year: "2022",
        creator: "梅雨酒",
        html: `
            <p>ブロックが三角形の落ち物ゲームです。<br>
            難しめですがパズルが好きな人はハマれると思います。</p>
            <a href="https://kishunankoubai.github.io/pentamond/" target="_blank">Play(PC向け)</a>

        `,
    },
    {
        image: "image/hatachi.png",
        title: "20歳になる前に",
        year: "2024",
        creator: "いぽた",
        html: `
            <p>
                1日で作ったノベルゲーム<br>
                お子様向けじゃないよ
            </p>
            <a href="https://ipotazero.github.io/hatachi/" target="_blank">Play(PC向け)</a>
        `,
    },
    {
        image: "image/twd.png",
        title: "The Whimsical Days!",
        year: "2023",
        creator: "いぽた",
        html: `
            <p>
                弾幕2作目。
                <a href="https://ososikirackets.itch.io/the-whimsical-days" target="_blank">Play(PC向け)</a>
            </p>
        `,
    },
    {
        image: "image/tdd.png",
        title: "The Delightful Days!",
        year: "2023",
        creator: "いぽた",
        html: `
            <p>
                弾幕1作目。
                <a href="https://ososikirackets.itch.io/the-delightful-days" target="_blank">Play(PC向け)</a>
            </p>
        `,
    },
    {
        image: "image/angel.png",
        title: "angel",
        year: "2023",
        creator: "いぽた",
        html: `
            <p>散歩ゲー</p>
            <a href="https://ipotazero.github.io/angel/" target="_blank">Play(PC向け)</a>
        `,
    },
]

const ul = document.querySelector(".works-list")
ul.innerHTML = ""
games.forEach((w, i) => {
    ul.insertAdjacentHTML(
        "beforeend",
        `
            <img src="${w.image}" alt="${w.title}" tabindex="0" role="button" data-index="${i}"/>
        `,
    )
})

// モーダルの制御
const modal = document.getElementById("work-modal")
const modalImg = modal.querySelector(".modal-img")
const modalTitle = modal.querySelector(".modal-title")
const modalCreator = modal.querySelector(".modal-creator")
const modalBody = modal.querySelector(".modal-body")
const modalClose = modal.querySelector(".modal-close")

function openModal(work) {
    modalTitle.textContent = work.title
    modalCreator.innerHTML = "作者：" + work.creator + ", " + work.year + "年"
    modalImg.src = work.image
    modalBody.innerHTML = work.html || "<p>説明はまだありません。</p>"
    modal.hidden = false
    document.body.classList.add("modal-open")
    modalClose.focus()
}

function closeModal() {
    modal.hidden = true
    document.body.classList.remove("modal-open")
}

ul.addEventListener("click", (e) => {
    const img = e.target.closest("img[data-index]")
    if (img) openModal(games[Number(img.dataset.index)])
})

ul.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return
    const img = e.target.closest("img[data-index]")
    if (!img) return
    e.preventDefault()
    openModal(games[Number(img.dataset.index)])
})

modalClose.addEventListener("click", closeModal)
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal()
})
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal()
})
