fetch("https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct", {
    method: "POST",
    headers: {
        "Authorization": `Bearer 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`,
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ inputs: "Test job description" })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));
