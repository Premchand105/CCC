let str = "hello every one";
let freq = new Array(26).fill(0);

for (const ch of str) {
    if (ch >= 'a' && ch <= 'z') {
        freq[ch.charCodeAt(0) - 97]++;
    }
}

for (let i = 0; i < 26; i++) {
    if (freq[i] > 0) {
        console.log(String.fromCharCode(i + 97), freq[i]);
    }
}