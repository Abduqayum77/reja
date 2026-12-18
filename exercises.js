async function getUser(data) {
    return new Promise((resolve, reject) => {
        setTimeout(function () {
            if (typeof data === 'string') {
                resolve('User data received');
            } else {
                reject('It is different datatype');
            }
        }, 1000);
    });
}

async function call(data) {
    try {
        let response = await getUser(data);
        console.log(response);
    } catch (err) {
        console.log(err);
    } finally {
        console.log('Finally always works');
    }
}

call('5');
