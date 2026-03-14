const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

class AVLNode {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.h = 1;
    }
}

class AVLTree {

    height(node) {
        return node ? node.h : 0;
    }

    getBF(node) {
        return node ? this.height(node.left) - this.height(node.right) : 0;
    }

    updateHeight(node) {
        node.h = 1 + Math.max(this.height(node.left), this.height(node.right));
    }

    rightRotate(y) {

        let x = y.left;
        let t2 = x.right;

        x.right = y;
        y.left = t2;

        this.updateHeight(y);
        this.updateHeight(x);

        return x;
    }

    leftRotate(x) {

        let y = x.right;
        let t2 = y.left;

        y.left = x;
        x.right = t2;

        this.updateHeight(x);
        this.updateHeight(y);

        return y;
    }

    insert(node, key) {

        if (!node) return new AVLNode(key);

        if (key < node.data)
            node.left = this.insert(node.left, key);
        else
            node.right = this.insert(node.right, key);

        this.updateHeight(node);

        let bf = this.getBF(node);

        if (bf > 1 && key < node.left.data)
            return this.rightRotate(node);

        if (bf < -1 && key > node.right.data)
            return this.leftRotate(node);

        if (bf > 1 && key > node.left.data) {
            node.left = this.leftRotate(node.left);
            return this.rightRotate(node);
        }

        if (bf < -1 && key < node.right.data) {
            node.right = this.rightRotate(node.right);
            return this.leftRotate(node);
        }

        return node;
    }
}

let tree = new AVLTree();
let root = null;

app.post("/insert", (req, res) => {

    let val = req.body.value;

    root = tree.insert(root, val);

    res.json(root);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});