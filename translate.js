// auto dectect -> korean
const axios = require('axios');

const text = 'This is sentence for testing.';

axios.post(
    'https://papago.naver.com/apis/langs/dect',
    {
        query: text
    },
    {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
        }
    }
).then(result => {
    if (result.data.langCode) {
        axios.post(
            'https://papago.naver.com/apis/n2mt/translate',
            {
                source: result.data.langCode,
                target: 'ko',
                text,
                dict: true,
                useGlossary: false,
                honorific: false,
                dictDisplay: 30,
                usageAgreed: true
            },
            {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
                }
            }
        ).then(res => {
            console.log(res.data.translatedText);
        })
    }
})
