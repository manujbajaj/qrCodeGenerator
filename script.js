document.addEventListener("DOMContentLoaded",()=>{
    const input=document.querySelector(".input");
    const submit=document.querySelector(".button");
    const imageContainer=document.querySelector(".image");
    const image=document.querySelector(".img");
    let updateValue=(Qrcode)=>{
        image.src=Qrcode;
        imageContainer.classList.add("show");
    }

    function fetchDetails(){
        const data=input.value;
        console.log(data);
        const Qrcode=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${data}`

        updateValue(Qrcode);
    }


    submit.addEventListener("click",fetchDetails);
})
