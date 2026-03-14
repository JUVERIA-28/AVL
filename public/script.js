class Node{
constructor(value){
this.value=value
this.left=null
this.right=null
this.height=1
}
}

let root=null

function height(n){
return n ? n.height : 0
}

function balanceFactor(n){
return n ? height(n.left)-height(n.right) : 0
}

function rightRotate(y){

let x=y.left
let t2=x.right

x.right=y
y.left=t2

y.height=Math.max(height(y.left),height(y.right))+1
x.height=Math.max(height(x.left),height(x.right))+1

return x
}

function leftRotate(x){

let y=x.right
let t2=y.left

y.left=x
x.right=t2

x.height=Math.max(height(x.left),height(x.right))+1
y.height=Math.max(height(y.left),height(y.right))+1

return y
}

function insert(root,value){

if(!root) return new Node(value)

if(value < root.value)
root.left=insert(root.left,value)

else
root.right=insert(root.right,value)

root.height=1+Math.max(height(root.left),height(root.right))

let balance=balanceFactor(root)

if(balance>1 && value<root.left.value)
return rightRotate(root)

if(balance<-1 && value>root.right.value)
return leftRotate(root)

if(balance>1 && value>root.left.value){
root.left=leftRotate(root.left)
return rightRotate(root)
}

if(balance<-1 && value<root.right.value){
root.right=rightRotate(root.right)
return leftRotate(root)
}

return root
}

function insertNode(){

let value=document.getElementById("value").value
if(value==="") return

root=insert(root,parseInt(value))

document.getElementById("value").value=""

drawTree()
}

function drawTree(){

let tree=document.getElementById("tree")
let lines=document.getElementById("lines")

tree.innerHTML=""
lines.innerHTML=""

drawNode(root,window.innerWidth/2,40,200)
}

function drawNode(node,x,y,offset){

if(!node) return

let tree=document.getElementById("tree")

let nodeDiv=document.createElement("div")
nodeDiv.className="node"
nodeDiv.innerText=node.value

nodeDiv.style.left=(x-25)+"px"
nodeDiv.style.top=y+"px"

tree.appendChild(nodeDiv)

if(node.left){

drawLine(x,y+26,x-offset,y+100)

drawNode(node.left,x-offset,y+100,offset/1.5)
}

if(node.right){

drawLine(x,y+26,x+offset,y+100)

drawNode(node.right,x+offset,y+100,offset/1.5)
}
}

function drawLine(x1,y1,x2,y2){

let svg=document.getElementById("lines")

let line=document.createElementNS("http://www.w3.org/2000/svg","line")

line.setAttribute("x1",x1)
line.setAttribute("y1",y1)
line.setAttribute("x2",x2)
line.setAttribute("y2",y2)

line.setAttribute("stroke","#475569")
line.setAttribute("stroke-width","2")

svg.appendChild(line)
}