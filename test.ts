(async () => {
    const e = await fetch('https://neonhost.com.br').then(i => i.text());
    const splited = e.indexOf('follow')
    console.log(e)
    console.log(/follow/.test(e))
})()