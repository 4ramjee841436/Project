let h= document.getElementById("main");
let arr=["https://i.pinimg.com/564x/e0/14/e0/e014e0c8453fa2eacd90af5f28f9719e.jpg",
"https://www.clipartmax.com/png/middle/231-2310831_latest-1-all-pokemons-one-by-one.png",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREFPSdxPXXl1KfslQp3nv-4UEd8pGMYRBRZg&s",
"https://www.clipartmax.com/png/middle/275-2751802_image-one-by-one-pokemon-in-hd.png",
"https://media.cnn.com/api/v1/images/stellar/prod/210226041421-02-pokemon-anniversary-design.jpg?q=w_1110,c_fill",
"https://i.pinimg.com/564x/8a/66/62/8a66628e6625ffaba92b8fc059e84055.jpg",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCa3Gy5IhfI3BYJZqNPSsd-WxnyAW-jC3CKw&s",
"https://freepngimg.com/thumb/pokemon/37543-2-pokemon-picture-thumb.png",
"https://i.pinimg.com/564x/ec/dc/1c/ecdc1c751a5bbbee790c6b6b862dc2f6.jpg",
"https://i.pinimg.com/564x/9d/60/6e/9d606e7b8fb0cbe9b7e1a08628210edb.jpg",
"https://i.pinimg.com/564x/ef/c2/aa/efc2aa1d80ae0df2d0a34d3dcdec664c.jpg",
"https://media.istockphoto.com/id/458996397/photo/plastic-pikachu-pok%C3%A9mon-character.jpg?s=612x612&w=0&k=20&c=cW5j0jMiDawR8jbZspnPmfPd9E_F5k-56Nti_I70KtM=",
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDL1_pusfCI6r7QvAxs-J30TbIrIs_syqOzA&s"];
let s="";
for(let i=1;i<=60;i++){
    let r=Math.floor(Math.random()*arr.length);
    s+=`<div class="card"><img src=${arr[r]}></div>`;
   
}
h.innerHTML=s;


