const works = [
    {
        height: 100,
        title: "世界が滅ばない理由。(梅雨酒)",
        url: "illustrations/世界が滅ばない理由。.psd",
        layers: [
            ["レイヤー 1", "レイヤー 2"],
            ["レイヤー 1", "レイヤー 3"],
            ["レイヤー 1", "レイヤー 4"],
            ["レイヤー 1", "レイヤー 5"],
            ["レイヤー 1", "レイヤー 6"],
            ["レイヤー 1", "レイヤー 7"],
            ["レイヤー 1", "レイヤー 8"],
        ],
    },
    {
        height: 100,
        title: "ひとやしきの魔女(いぽた)",
        url: "illustrations/ひとやしき.psd",
        layers: Array.from({ length: 41 }, (_, i) => ["レイヤー 1", "レイヤー " + (i + 2)]).concat([
            ["レイヤー 1", "レイヤー 43", "レイヤー 44", "レイヤー 49"],
            ["レイヤー 1", "レイヤー 50"],
        ]),
    },
    {
        height: 600,
        title: "Purine(いぽた)",
        url: "illustrations/Purine.psd",
        layers: [["レイヤー 2", "レイヤー 3", "レイヤー 4", "レイヤー 5"]],
    },
    {
        height: 600,
        title: "Benzene(いぽた)",
        url: "illustrations/Benzene.psd",
        layers: [["レイヤー 2", "レイヤー 3", "レイヤー 4", "レイヤー 5"]],
    },
    {
        height: 600,
        title: "Citri(いぽた)",
        url: "illustrations/Citri.psd",
        layers: [["レイヤー 2", "レイヤー 3"]],
    },
    {
        height: 600,
        title: "Thalido-55(いぽた)",
        url: "illustrations/Thalido-55.psd",
        layers: [["レイヤー 2", "レイヤー 3", "レイヤー 4", "レイヤー 5"]],
    },
    {
        height: 600,
        title: "Thalido-66(いぽた)",
        url: "illustrations/Thalido-66.psd",
        layers: [["フォルダ 1"]],
    },
    {
        height: 600,
        title: "Ammon(いぽた)",
        url: "illustrations/Ammon.psd",
        layers: [["レイヤー 1", "レイヤー 3", "レイヤー 4", "レイヤー 5", "レイヤー 6"]],
    },
    {
        height: 600,
        title: "ゆぃぐぬぃ(いぽた)",
        url: "illustrations/ゆぃぐぬぃ.psd",
        layers: [["レイヤー 4", "レイヤー 5"]],
    },
    {
        height: 100,
        title: "doughnut(いぽた)",
        url: "illustrations/doughnut.psd",
        layers: [
            ["レイヤー 1"],
            ["レイヤー 2", "レイヤー 3"],
            ["レイヤー 4"],
            ["レイヤー 5"],
            ["レイヤー 6"],
            ["レイヤー 7"],
            ["レイヤー 8"],
        ],
    },
    {
        height: 100,
        title: "ハチャモチャな冒険！(梅雨酒)",
        url: "illustrations/ハチャモチャな冒険！.psd",
        layers: Array.from({ length: 13 }, (_, i) => ["レイヤー " + (i + 1)]),
    },
]

const output = document.getElementById("psd-output")

// 名前でノード(レイヤー or フォルダ)をツリー全体から再帰的に探す
function findNode(nodes, name) {
    for (const node of nodes || []) {
        if (node.name === name) return node
        if (node.children) {
            const found = findNode(node.children, name)
            if (found) return found
        }
    }
    return undefined
}

// ノードが持つ「実際に描画できるレイヤー(canvasを持つもの)」を再帰的に集める
function collectDrawableLayers(node, list = []) {
    if (node.children && node.children.length) {
        node.children.forEach((child) => collectDrawableLayers(child, list))
    } else if (node.canvas) {
        list.push(node)
    }
    return list
}

function renderCombination(psd, names) {
    const canvas = document.createElement("canvas")
    canvas.width = psd.width
    canvas.height = psd.height
    const ctx = canvas.getContext("2d")

    names.forEach((name) => {
        const node = findNode(psd.children, name)
        if (!node) {
            console.warn(`レイヤー/フォルダが見つかりません: "${name}"`)
            return
        }
        const layers = collectDrawableLayers(node)
        layers.forEach((layer) => {
            ctx.globalAlpha = layer.opacity
            ctx.drawImage(layer.canvas, layer.left, layer.top)
        })
    })

    return canvas
}

works.forEach((work) => {
    const group = document.createElement("div")
    group.classList.add("group")

    group.innerHTML = `
                    <div class="title">読み込み中: ${work.url}</div>
                    <div class="images"></div>
                `

    const title = group.querySelector(".title")
    const images = group.querySelector(".images")

    output.appendChild(group)

    fetch(work.url)
        .then((res) => res.arrayBuffer())
        .then((buffer) => {
            const psd = agPsd.readPsd(buffer)
            title.textContent = work.title

            work.layers.forEach((combo) => {
                const wrapper = document.createElement("div")
                const canvas = renderCombination(psd, combo)
                canvas.style.height = `${work.height}px`
                wrapper.appendChild(canvas)
                images.appendChild(wrapper)
            })
        })
})
