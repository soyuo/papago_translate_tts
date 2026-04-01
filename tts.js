const axios = require('axios');

const text = 'Hello, world!';

axios.post(
    'https://papago.naver.com/apis/tts/makeID',
    {
        alpha: 0,
        pitch: 0,
        speaker: 'kyuri',
        speed: 0,
        text
    },
    {
        headers: {
            'content-type': 'application/x-www-form-urlencoded; charset=UTF-8'
        }
    }
).then(res => {
    if (res.data.id) {
        console.log(`https://papago.naver.com/apis/tts/${res.data.id}`) // binary url
    } else {
        console.log('error')
    }
})
