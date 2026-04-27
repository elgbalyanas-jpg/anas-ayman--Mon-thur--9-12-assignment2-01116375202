const  path = require('path');
function logs (){

    console.log(path.basename(__filename));
    console.log(path.dirname(__filename));
}
logs();
console.log("-------------------------------");
2
function logs2 (filepath){
    const base_name = path.basename(filepath);
    console.log(base_name);
}          
logs2('/user/files/report.pdf');
console.log("-------------------------------");
// //3
function logs3 (filepath2){
    const format=path.format(filepath2)
    console.log(format);
}
logs3({ dir: "/folder", name: "app", ext: ".js" });
console.log("-------------------------------");
//4
function logs4 (filepath3){
    const ext = path.extname(filepath3)
    console.log(ext);
}
logs4('/docs/readme.md');
console.log("-------------------------------");
//5
function logs5 (filepath4){
    const parsee = path.parse(filepath4)
    return{

     name: parsee.name,
     ext: parsee.ext 
    } ;
} 
console.log(logs5('/home/app/main.js'));

console.log("--------------------------------------")
//6
function logs6 (input ){
    const isAbsolute = path.isAbsolute(input);
    console.log(isAbsolute);


}
logs6('/home/user/file.txt');

console.log("--------------------------------------")
//7
function logs7 (input2,input3,input4){ 
    const Goin= path.join(input2, input3, input4);
    console.log(Goin);     
}
logs7("src", "components" ,"App.js");

console.log("--------------------------------------")
//8
function logs0 (input2){
    const resolvee = path.resolve(input2);
    console.log(resolvee);
}
logs0('./index.js');

console.log("--------------------------------------")
//9
function logs8 (input2,input3){ 
    const Goin= path.join(input2, input3);
    console.log(Goin);     
}
logs8('/folder1','/folder2/file.txt');

console.log("--------------------------------------")

//10
const fs = require('fs');
function logs9 (input2)
{
     fs.unlink(input2, (err) => {
        if (err) {
          console.error('Error deleting file:', err);
        } else {
          const base_name = path.basename(input2);
            console.log(`the  ${base_name} is deleted`);
        

}})}
logs9('/path/to/file.txt');
console.log("--------------------------------------")
//11        
function folsersync(name){
    try {
        fs.mkdirSync(name);
        console.log(`the ${name} is created`);
      } catch (err) {
        console.error('Error creating folder:', err);
      } }
folsersync('new_folder');
console.log("--------------------------------------")
//12
const EventEmitter = require('events');
const myEmitter = new EventEmitter();
myEmitter.on('start' , () => {
    console.log(' wewlcome event triggerd' );
}

    )
    myEmitter.emit('start');
    console.log("--------------------------------------")
//13
myEmitter.on('login' , (user) => {
    console.log(`user logged in: ${user}` );
});
myEmitter.emit('login', 'ahmed');
console.log("--------------------------------------")
//14
function readdd(input ){
    const readfile = fs.readFileSync(input, 'utf-8');
    console.log(readfile);
}   
readdd('mmm.txt');
console.log("--------------------------------------")
//15
function writt(input , content){
    fs.writeFile(input, content, (err) => {
        if (err) {
          console.error('Error writing to file:', err);
        } else {
          console.log(`Content written to ${input}`);
        }
      });
}
writt('./async.txt',"async save");
console.log("--------------------------------------")
//16
function checkd(input){
    const exists = fs.existsSync(input);
    console.log(exists);
}
checkd('./async.txt');
console.log("--------------------------------------")
//17
const os = require('os');

function getOSInfo() {
    const info = {
        Platform: os.platform(),
        Arch: os.arch()
    };
    console.log(info);
}
getOSInfo();
