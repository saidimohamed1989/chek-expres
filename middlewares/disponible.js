const date = new Date();
const day=date.getDay();
const hour=date.getHours();
const diponible=(req, res, next)=>{
    if(day>=1 && day<=5 && hour>=9 && hour<17){
next();

    }
    else{
        res.render("erreu");
    }
}
module.exports=diponible;
