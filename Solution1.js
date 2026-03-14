function printDiamond(n) {
    for (let i = 1; i <= n; i++) {
        let line = "";
        for (let j = i; j < n; j++) line += " ";
        for (let j = 1; j <= i; j++) {
            line += (j === 1 || j === i) ? "*" : " ";
            if (j < i) line += " ";
        }
        console.log(line);
    }
    for (let i = n - 1; i >= 1; i--) {
        let line = "";
        for (let j = n; j > i; j--) line += " ";
        for (let j = 1; j <= i; j++) {
            line += (j === 1 || j === i) ? "*" : " ";
            if (j < i) line += " ";
        }
        console.log(line);
    }
}

printDiamond(5);
