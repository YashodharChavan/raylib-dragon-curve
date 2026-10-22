function gen(depth) {
    let answer = [0];
    if (depth === 0) return [0];
    for (let i = 0; i < depth; i++) {
        const temp = [];
        let left = 45;
        let right = -45;
        for (let j = 0; j < answer.length; j++) {
            temp.push(answer[j] + left);
            temp.push(answer[j] + right);
            left = -left;
            right = -right;
        }
        answer = temp;
    }
    return answer;
}

console.log(gen(3))
