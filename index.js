async function hai(url) {
  try {
    const res = await fetch(url, {
      headers: { 
        "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)" 
      },
      redirect: "follow"
    })

    const html = await res.text()

    // Detect video
    const videoMatch = html.match(/"contentUrl":"(https:\/\/v1\.pinimg\.com\/videos\/[^"]+\.mp4)"/)

    // Detect images from multiple possible resolutions
    const resolutions = [
      /"imageSpec_736x":\{"url":"(https:\/\/i\.pinimg\.com\/736x\/[^"]+)"/,
      /"imageSpec_600x":\{"url":"(https:\/\/i\.pinimg\.com\/600x\/[^"]+)"/,
      /"imageSpec_564x":\{"url":"(https:\/\/i\.pinimg\.com\/564x\/[^"]+)"/,
      /"originals":\{"url":"(https:\/\/i\.pinimg\.com\/[^"]+)"/
    ]

    let imageURL = null
    for (const r of resolutions) {
      const match = html.match(r)
      if (match) {
        imageURL = match[1]
        break
      }
    }

    // Title
    const title = html.match(/"name":"([^"]+)"/)

    // Owner info
    const author = html.match(/"fullName":"([^"]+)".+?"username":"([^"]+)"/)

    return {
      status: true,
      type: videoMatch ? "video" : (imageURL ? "image" : "unknown"),
      title: title?.[1] || "-",
      author: author?.[1] || "-",
      username: author?.[2] || "-",
      media: videoMatch?.[1] || imageURL || "-"
    }

  } catch (e) {
    return {
      status: false,
      error: e.message
    }
  }
}


// TEST
async function run(){
  console.log(await hai("https://pin.it/lOPdveAO7"))
}

run()