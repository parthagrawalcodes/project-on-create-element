let btn=document.querySelector('button');
let main=document.querySelector('main');
btn.addEventListener('click',function(){
    let div=document.createElement('div');
    div.style.height=`3rem`;
    div.style.width=`3rem`;
    div.style.position='absolute';
    
    let c1=Math.floor(Math.random()*256);
    let c2=Math.floor(Math.random()*256);
    let c3=Math.floor(Math.random()*256);
    div.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
    let x=Math.random()*90;
    let y=Math.random()*90;
    div.style.top=y+'%';
    div.style.left=x+'%';
    main.appendChild(div);
})