import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.117.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.121.1/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.117.0/examples/jsm/loaders/GLTFLoader.js';
import { RGBELoader } from 'https://cdn.jsdelivr.net/npm/three@0.117.0/examples/jsm/loaders/RGBELoader.js';
import { FlakesTexture } from 'https://cdn.jsdelivr.net/npm/three@0.117.0/examples/jsm/textures/FlakesTexture.js';
import { DRACOLoader } from 'https://cdn.jsdelivr.net/npm/three@0.117.0/examples/jsm/loaders/DRACOLoader.js';
import { CSS3DRenderer, CSS3DObject } from 'https://cdn.jsdelivr.net/npm/three@0.117.0/examples/jsm/renderers/CSS3DRenderer.js';
import TWEEN from 'https://cdn.jsdelivr.net/npm/@tweenjs/tween.js@18.5.0/dist/tween.esm.js';

const coffeAudio = new Audio('./audio/Coffe.mp3')
const fanAudio = new Audio('./audio/Fan.mp3');
const faxAudio = new Audio('./audio/Fax.mp3');
const newKeyboard = new Audio('./audio/NewKeyboard.mp3');
const officeNoiseAudio = new Audio('./audio/Office Background Noise.mp3');
const oldKeyboard = new Audio('./audio/OldKeyboard.mp3');
const mouseClick = new Audio("./audio/Mouse Click.mp3");
const writing = new Audio("./audio/Write.mp3");
const cobytv = {volume: 1};
var sendButton;
let currentTime;
let mixer = []
let clock = new THREE.Clock();
let numberOfLoaders = 5;
let currentLoadedPercents = [0,0,0,0,0];

let loadingVideo = document.getElementById("loading-video");
//LEGENDA pCube61 za RAYCASTER
const areasFinalPositions = [
    {
        name: "3D view",
        position: {x: 1.4535985430985512, y: 1.5354818932480456, z: 4.618974743104538},
        target: {x: 0.09520077651393845, y: 0.5955300195391987, z: 0.043899130416516},
        volumes:{
            oldKeyboard: 0,
            newKeyboard: 0,
            fan: 0,
            cobytv: 0,
            fax: 0,
            coffe: 0,
            printer: 0
        }
    },
    {
        name: "Legenda",
        position: {x: -1.872725313017173, y: 0.7575511925656975, z: 2.6638218294644784},
        target: {x: -1.872725313017173, y: 0.7575511925656975, z: 2.6638218294644784-1},//{x: -1.8847414757911118, y: 0.5389503556498647, z: -0.011046766749739357},
        volumes:{
            oldKeyboard: 0.2,
            newKeyboard: 0,
            fan: 0,
            cobytv: 0,
            fax: 0,
            coffe: 0,
            printer: 0
        },
        meshNames: ["pCube61"]
    },
    {
        name: "About us",
        position: {x: 0.802924122375364, y: 0.6097711896626405, z: 0.579339489806804},        
        target: {x: 0.7868629868012573, y: 0.5948364304078929, z: 1.354959155809425},//{x: 0.763216839627092, y: 0.43977138689181205, z: 2.189439385945951},
        volumes:{
            oldKeyboard: 0,
            newKeyboard: 1,
            fan: 0.2,
            cobytv: 0,
            fax: 0.1,
            coffe: 0.1,
            printer: 0.3
        },
        meshNames: ["polySurface15154", "Chair_Mesh", "pc2group63LCD", "polySurface25358", "polySurface25354", "pc2group63Box09"]
    },
    {
        name: "Projects",
        position: {x: -0.7800125277905695, y: 0.5917496563660216, z: 0.15466341701305603},
        target: {x: -0.7800125277905695, y: 0.5917496563660216, z: 0.15466341701305603+0.1},//{x: -0.7838123725277506, y: 0.5887321574766907, z: 2.19872120449168218},
        volumes:{
            oldKeyboard: 1,
            newKeyboard: 0,
            fan: 0.2,
            cobytv: 0.3,
            fax: 0,
            coffe: 0,
            printer: 0
        },
        meshNames: ["polySurface15154001", "polySurface20444", "polySurface20443", "polySurface20431", "Office_chair", "polySurface20445", "polySurface20446"]
    },
    {
        name: "Prints",
        position: {x: 1.1218587495849643, y: 0.948109759771135, z: -0.84380039964},
        target: {x: 1.1218452163411685, y: 0.7230707550018614, z: -0.85285968782},
        volumes:{
            oldKeyboard: 0,
            newKeyboard: 0.2,
            fan: 0,
            cobytv: 0,
            fax: 0.3,
            coffe: 0.3,
            printer: 1
        },
        meshNames: ["polySurface15154002", "Cube001", "Lampa_Mesh", "polySurface15105003", "polySurface15105002", "polySurface15105001", "polySurface15105", "pCylinder4"]
    },
    {
        name: "Coby TV",
        position: {x: -0.6149746529904082, y: 1.0228103014597112, z: -0.0459828192},
        target: {x: -0.6149746529904082-0.1, y: 1.0228103014597112, z: -0.0459828192},//{x: -1.3863093832644187, y: 1.0228103014597112, z: -0.04584200512},
        volumes:{
            oldKeyboard: 0.3,
            newKeyboard: 0,
            fan: 0.2,
            cobytv: 1,
            fax: 0,
            coffe: 0,
            printer: 0
        },
        meshNames: ["polySurface25358","polySurface20758", "Mesh595_1"]
    },
    {
        name: "Contacts",
        position: {x: -0.9660946829093403, y: 0.7348224968644711, z: -0.85429053215},
        target: {x: -0.9660946829093403, y: 0.7348224968644711, z: -0.85429053215-0.1},//{x: -0.9728001225649843, y: 0.7281169064488876, z: -1.85424556721-0.1},//{x: -0.9820761738607142, y: 0.7420832385374955, z: -1.1449726298996707},
        volumes:{
            oldKeyboard: 0,
            newKeyboard: 0,
            fan: 0,
            cobytv: 0.3,
            fax: 1,
            coffe: 1,
            printer: 0.2
        },
        meshNames: ["polySurface25371001", "coffee_maker_base_Cube_MaterialMain", "pPlane49", "__6_07"]
    }
]
let videoTexture2dTo3D = new THREE.VideoTexture(document.getElementById('2d-to-3d'))
let videoTexturePrototyping = new THREE.VideoTexture(document.getElementById('prototyping'));
let videoTexturetoyDesign = new THREE.VideoTexture(document.getElementById('toy-design'));
let imageTVDefault = new THREE.TextureLoader().load("./video/TV/tv-default.png");
let videoTVGlitch = new THREE.VideoTexture(document.getElementById("tv-glitch"));

let videoEva = new THREE.VideoTexture(document.getElementById("eva"));
let videoGGDAO = new THREE.VideoTexture(document.getElementById("GGDAO"));
let videoCatalog = new THREE.VideoTexture(document.getElementById("catalog"));
let videoVisual = new THREE.VideoTexture(document.getElementById("visual"));
let videoPrint = new THREE.VideoTexture(document.getElementById("print"));
let videoCobystudio = new THREE.VideoTexture(document.getElementById("cobystudio"));

let videos = [];

let videosDOM = document.getElementsByClassName("tv-videos");
for(var i = 0; i < videosDOM.length; i++){
    videos.push(new THREE.VideoTexture(videosDOM[i]));
}

let personalIMGs = [
    new THREE.TextureLoader().load("./img/Personal_IMG/39799685_10215768190944937_5346180173991510016_n (2).jpg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/cibo.jpg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/GLA Bocciodromo 30.07.21-136.jpg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/WhatsApp Image 2022-10-19 at 12.43.11.jpeg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/WhatsApp Image 2022-10-19 at 12.45.40.jpeg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/WhatsApp Image 2022-10-19 at 12.49.27.jpeg"),
    new THREE.TextureLoader().load("./img/Personal_IMG/WhatsApp Image 2022-10-19 at 12.53.10.jpeg")
];


let imageOldPCDefault = new THREE.TextureLoader().load("./img/Prj-01.png")
let models = {
    AboutUs: {
        name: "About us",
        textures: {
            about: {
                texture: "./img/about_us-12.png"
            },
            skills: {
                texture: "./img/about_us-11.png"
            },
            experience: {
                texture: "./img/about_us-13.png"
            }
        }
    },
    Prints: {
        name: "Prints",
        textures: {
            "2d-to-3d":{
                texture: videoTexture2dTo3D,
            },
            "prototyping":{
                texture: videoTexturePrototyping,
            },
            "toy-design":{
                texture: videoTexturetoyDesign,
            }
        }
    },
    CobyTV: {
        name: "Coby TV",
        isPlayed: false,
        textures:{
            default:{
                texture: imageTVDefault
            },
            glitch: {
                texture: videoTVGlitch
            },
            videos:{
                texture: videos,
                currentIndex: -1
            }
        }
    },
    Projects:{
        name: "Projects",
        currentTextureName: "screen",
        textures:{
            screen:{
                texture:imageOldPCDefault
            },
            eva:{
                texture:videoEva,
                function:()=>{
                    window.open("https://www.instagram.com/evacomeva");
                } 
            },
            GGDAO:{
                texture:videoGGDAO,
                function:()=>{
                    window.open("https://ggdao.io/")
                } 
            },
            catalog:{
                texture:videoCatalog,
                function:()=>{
                    window.open("https://www.clerprem.com/railway/");
                } 
            },
            visual:{
                texture:videoVisual,
                function:()=>{
                    tweenToArea("Coby TV")
                }
            },
            print:{
                texture:videoPrint,
                function:()=>{
                    tweenToArea("Prints")
                }
            },
            cobystudio:{
                texture:videoCobystudio,
                function:()=>{
                    return;
                }
            }
        }
    },
    PersonalIMG: {
        name: "Personal IMG",
        textures: personalIMGs,
        currentPersonalIMGIndex: 0
    },
    Contacts:{
        name: "Contacts",
    }

}

models["CobyTV"]["textures"]["glitch"]["texture"].image.addEventListener("ended", (e)=>{
    models["CobyTV"]["textures"]["videos"]["currentIndex"] = (models["CobyTV"]["textures"]["videos"]["currentIndex"] + 1) % models["CobyTV"]["textures"]["videos"]["texture"].length;
    models["CobyTV"]["textures"]["videos"]["texture"][models["CobyTV"]["textures"]["videos"]["currentIndex"]].image.play();
    models["CobyTV"]["obj"].children[0].visible = true;
    models["CobyTV"]["textures"]["videos"]["texture"][models["CobyTV"]["textures"]["videos"]["currentIndex"]].image.volume = cobytv.volume;

    models["CobyTV"]["obj"].material.map = models["CobyTV"]["textures"]["videos"]["texture"][models["CobyTV"]["textures"]["videos"]["currentIndex"]];
    models["CobyTV"]["obj"].material.map.flipY = false;
},false)

let videoTextures = models["CobyTV"]["textures"]["videos"]["texture"];
for(let i = 0; i < videoTextures.length; i++){
    videoTextures[i].image.addEventListener("ended", ()=>{
        startPlayingVideos();
    }, false);
}

let currentArea = "3D view";
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.06); // FOG;
const ambientlight = new THREE.AmbientLight(0xffffff, 0.2);//new THREE.AmbientLight(0x9900ff, 1);
scene.add(ambientlight);

const directionalLight = new THREE.DirectionalLight( 0xffffff, 1 );
directionalLight.position.set(5,10,7.5+15);
scene.add( directionalLight );

var light = new THREE.PointLight( 0xffffff, 0.3, 100 );
light.position.set( 0, 12, 0+15 );
light.castShadow = true;
light.shadow.mapSize.width = 1024;
light.shadow.mapSize.height = 1024;
light.shadow.camera.near = 2;
light.shadow.camera.far = 100;
scene.add( light );


let camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
//camera.position.set(5.117645832399363, 2.835695678086428, 4.353847412671963+15);
/*
position: {x: 1.4535985430985512, y: 1.5354818932480456, z: 4.618974743104538},
        target: {x: 0.09520077651393845, y: 0.5955300195391987, z: 0.043899130416516},
         */
camera.position.set( 1.4535985430985512, 1.5354818932480456, 4.618974743104538+15)
scene.add(camera);

let canvasWidth = window.innerWidth;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
//renderer.shadowMap.type = THREE.PCFSoftShadowMap;
//renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

const rendererCSS = new CSS3DRenderer();
rendererCSS.setSize(window.innerWidth, window.innerHeight);
renderer.domElement.style.zIndex = -1;
rendererCSS.domElement.className = "top-0";
rendererCSS.domElement.appendChild(renderer.domElement);

document.body.appendChild(rendererCSS.domElement);



const controls = new OrbitControls(camera, document.querySelector("canvas"));
//controls.target.set(0,1,0+15);
controls.target.set(0.09520077651393845, 0.5955300195391987, 0.043899130416516+15)
controls.maxAzimuthAngle = Math.PI/2.2;
//controls.minAzimuthAngle = 3 * Math.PI/36;
controls.minAzimuthAngle = -Math.PI/6;
controls.maxPolarAngle = Math.PI/2;
controls.maxDistance = 12;
controls.update();
controls.enableZoom =true;
controls.enabled =true;


let envmaploader = new THREE.PMREMGenerator(renderer);
new RGBELoader().setPath('textures/').load('preller_drive_1k.hdr', function(hdrmap) {
    let texture = new THREE.CanvasTexture(new FlakesTexture());
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.x = 10*30;
    texture.repeat.y = 10*30;
   let envmap = envmaploader.fromCubemap(hdrmap);
   const ballMaterial = {
    clearcoat: 1.0,
    clearcoatRoughness:0.3, // roguhness
    metalness: 0.9,
    roughness:0.8,
    color: 0x333232,
    normalMap: texture,
    normalScale: new THREE.Vector2(0.15,0.15),
    envMap: envmap.texture,
    envMapIntensity: 0.2, //Env exposure
    side: THREE.DoubleSide
  };
  let ballGeo = new THREE.PlaneGeometry( 30, 30 );
  let ballMat = new THREE.MeshPhysicalMaterial(ballMaterial);
  let ballMesh = new THREE.Mesh(ballGeo,ballMat);
  ballMesh.position.z += 15;
  ballMesh.rotation.x += Math.PI/2;
  ballMesh.position.y -= 0.1;
  scene.add(ballMesh);
});

const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();

dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.117.0/examples/js/libs/draco/');
loader.setDRACOLoader( dracoLoader );
let studio;
let src = "./obj/noveTeksture.glb";
loader.load(
    src,

    (gltf)=>{
        document.getElementById("cover-video").currentTime = document.getElementById("cover-video").duration;
        studio = gltf.scene;
        studio.scale.set(30,30,30);
        studio.position.z += 15;
        controls.target.set(studio.position.x, studio.position.y+1, studio.position.z);
        studio.traverse(child=>{
            if(["Cube003", "Cube004", "Cylinder", "polySurface15118", "Cube", "Cube001", "Cube009", "Cube017", "pCylinder101", "pCylinder100", "pSphere1"].indexOf(child.name) > -1){
                child.scale.set(0,0,0);
                child.visible = false;
            }
            if(child.name.includes("Old_fan")){
                child.scale.set(0,0,0);
                child.visible = false;
            }
            if(child.isMesh){
                /*if(child.name == "polySurface20446"){
                    child.visible = false;
                    loader.load(
                        './obj/oldComputerScreen.glb',
                        (object)=>{
                            scene.add(object.scene);
                            object.scene.scale.set(0.3,0.3,0.3);
                            object.scene.position.z += 15;
                            console.log(object.scene);
                            object.scene.traverse(children =>{
                                if(children.isMesh){
                                    let prevMat = child.material;
                                    child.position.set(0,0,0);
                                    child.rotation.y += Math.PI/2;
                                    children.material = new THREE.MeshPhysicalMaterial(prevMat);
                                    children.material.metalness = 0;
                                    children.material.map = models["Projects"]["textures"]["screen"]["texture"];
                                    children.material.map.flipY = true;
                                    models["Projects"]["obj"] = children;
                                }
                            })
                        },
                        ( xhr )=> {
                            currentLoadedPercents[1] = (xhr.loaded / 4593064)/numberOfLoaders;
                            //console.log( "OLD COMPUTER: "+ ( xhr.loaded / 4593064 * 100 ) + '% loaded' );
                    
                        },
                        // called when loading has errors
                        ( error )=> {
                    
                            console.log( 'OLD COMPUTER: An error happened' + error);
                    
                        }
                    )
                    
                }*/
                if(child.name == "polySurface20446"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshPhysicalMaterial(prevMat);
                    child.material.metalness = 0;
                    child.material.map = models["Projects"]["textures"]["screen"]["texture"];
                    child.material.map.flipY = false;

                    child.material.map = models["Projects"]["textures"]["screen"]["texture"];
                    child.material.emissive.set(0x2d2d2d);
                    child.material.emissiveMap =  child.material.map;
                    
                    models["Projects"]["obj"] = child;
                }
                if(child.name == "polySurface20444"){
                    child.material.metalness = 0.85;
                }
                if(child.name == "Coby_Scene_polySurface15153"){
                    child.material.map = new THREE.TextureLoader().load("./img/mainZidnova (1) (4).png");
                    child.material.map.flipY = false;
                }
                if(child.name == "polySurface15133"){
                    child.material.map = new THREE.TextureLoader().load("./img/pod (1) (1) (1).png");
                    child.material.metalness = 0.8;
                    child.material.map.flipY = false;
                }
                if(child.name == "UV_Planes_newpPlane52"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.metalness = 0;
                    child.material.side = THREE.DoubleSide;
                    //child.material.color.set(0xffffff);
                    child.material.map = new THREE.TextureLoader().load("./img/about_us-12.png");
                    child.material.map.flipY = false;

                    child.material.emissive.set(0xbdbdbd);
                    child.material.emissiveMap =  child.material.map;

                    models["AboutUs"]["obj"] = child;
                    
                }
                if(child.name == "pPlane18"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshPhysicalMaterial(prevMat);
                    child.material.metalness = 0.95;
                    child.material.side = THREE.DoubleSide;
                    child.material.map = models["Prints"]["textures"]["2d-to-3d"]["texture"];
                    child.material.map.flipY = false
                    child.material.map.image.currentTime = 0.1;
                    models["Prints"]["obj"] = child;
                }
                if(child.name == "polySurface20758"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.map = models["CobyTV"]["textures"]["default"]["texture"];
                    child.material.map.flipY = false
                    models["CobyTV"]["obj"] = child;                    
                }
                if(child.name == "Plane1"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.transparent = true;
                    child.material.opacity = 0;
                    child.name = "About us"                   
                }
                if(child.name == "Plane1001"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.transparent = true;
                    child.material.opacity = 0;
                    child.name = "Projects"                   
                }
                if(child.name == "Plane1002"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.transparent = true;
                    child.material.opacity = 0;
                    child.name = "Prints"                   
                }
                if(child.name == "Plane1003"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.transparent = true;
                    child.material.opacity = 0;
                    child.name = "Coby TV"                   
                }
                if(child.name == "Plane1004"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    child.material.transparent = true;
                    child.material.opacity = 0;
                    child.name = "Contacts"                   
                }
                if(child.name == "polySurface20428"){
                    let prevMat = child.material;
                    child.material = new THREE.MeshStandardMaterial(prevMat);
                    child.material.color.set(0xffffff);
                    child.material.side = THREE.DoubleSide;
                    models["PersonalIMG"]["obj"] = child;
                    models["PersonalIMG"]["obj"].material.map = models["PersonalIMG"]["textures"][models["PersonalIMG"]["currentPersonalIMGIndex"]];
                    models["PersonalIMG"]["obj"].material.map.flipY = false;
                }
                if(child.name == "polySurface25360"){
                    child.position.z = 0.02795806543803215;
                }
                if(child.name == "pPlane49"){
                    models["Contacts"]["obj"] = child;
                    models["Contacts"]["obj"].material.roughness = 1;
                    models["Contacts"]["obj"].material.metalness = 0.8;
                    models["Contacts"]["obj"].material.map = new THREE.TextureLoader().load("./img/contacts-new-10.png");
                    models["Contacts"]["obj"].material.map.flipY = false;
                    //console.log(models["Contacts"]["obj"]);
                }
                if(child.name == "pCube15"){
                    child.material.transparent = true;
                    child.material.opacity = 0.7;
                }
            }
        });
        loader.load(
            './obj/3DPrinter.glb',
            (priterGLTF)=>{
                let printer = priterGLTF.scene;
                printer.traverse(child=>{
                    if(child.isMesh){
                        child.material.metalness = 0.45;
                    }
                })
                mixer.push(new THREE.AnimationMixer( priterGLTF.scene ));
                priterGLTF.animations.forEach( ( clip ) =>{
                    mixer[mixer.length-1].clipAction(clip).play();
                } )
                studio.add(printer);
            },
            ( xhr )=> {
                /*if(isFinite((xhr.loaded / 4593064)/numberOfLoaders))
                    currentLoadedPercents[1] = (xhr.loaded / 4593064)/numberOfLoaders;
                else{
                    currentLoadedPercents[1] += 0.01;
                }*/
                
                currentLoadedPercents[1] = (xhr.loaded / 4593064)/numberOfLoaders;
                //console.log( "PRINTER: "+ ( xhr.loaded / 4593064 * 100 ) + '% loaded' );
        
            },
            // called when loading has errors
            ( error )=> {
        
                console.log( 'PRINTER: An error happened' + error);
        
            }
        )
        scene.add(studio);

        loader.load(
            './obj/lights.glb',
            (lightsGLTF)=>{
                let lights = lightsGLTF.scene;
                lights.traverse(child=>{
                    if(child.isMesh){
                        if(["pCylinder100", "pCylinder101"].indexOf(child.name) > -1){
                            child.visible = false;
                        }
                    }
                })
                //console.log(lights);
                studio.add(lights);
            },
            ( xhr )=> {
                /*if(isFinite((xhr.loaded / 4593064)/numberOfLoaders))
                    currentLoadedPercents[2] = (xhr.loaded / 4593064)/numberOfLoaders;
                else{
                    currentLoadedPercents[2] += 0.01;
                }*/
                
                currentLoadedPercents[2] = (xhr.loaded / 68976)/numberOfLoaders;
                //console.log( "LIGHTS 1: "+ ( xhr.loaded / 4593064 * 100 ) + '% loaded' );
        
            },
            // called when loading has errors
            ( error )=> {
        
                console.log( 'LIGHTS 1: An error happened' + error);
        
            }
        )

        loader.load(
            './obj/untitled.glb',
            (lightsGLTF)=>{
                let lights = lightsGLTF.scene;
                /*lights.traverse(child=>{
                    if(child.isMesh){
                        if(["pCylinder100", "pCylinder101"].indexOf(child.name) > -1){
                            let prevMat = child.material;
                            child.material = new THREE.MeshPhongMaterial({color: 0x606060})
                        }
                    }
                })*/
                //console.log(lights);
                studio.add(lights);
            },
            ( xhr )=> {
                /*if(isFinite((xhr.loaded / 4593064)/numberOfLoaders))
                    currentLoadedPercents[3] = (xhr.loaded / 4593064)/numberOfLoaders;
                else{
                    currentLoadedPercents[3] += 0.01;
                }*/
                
                currentLoadedPercents[3] = (xhr.loaded / 68768)/numberOfLoaders;
                //console.log( "LIGHTS: "+ ( xhr.loaded / 4593064 * 100 ) + '% loaded' );
        
            },
            // called when loading has errors
            ( error )=> {
        
                console.log( 'LIGHTS: An error happened' + error);
        
            }
        )
        

        loader.load(
            './obj/Fan.glb',
            (fanGLTF)=>{
                let fan = fanGLTF.scene;
                fan.traverse(child=>{
                    if(child.isMesh){
                        child.material.metalness = 0.65;
                    }
                })
                mixer.push(new THREE.AnimationMixer( fanGLTF.scene ));
                fanGLTF.animations.forEach( ( clip ) =>{
                    mixer[mixer.length-1].clipAction(clip).play();
                } )
                //console.log(fan);
                
                onObjectLoaded();
                studio.add(fan);
            },
            ( xhr )=> {
                /*if(isFinite((xhr.loaded / 4593064)/numberOfLoaders))
                    currentLoadedPercents[4] = (xhr.loaded / 4593064)/numberOfLoaders;
                else{
                    currentLoadedPercents[4] += 0.01;
                }*/
                currentLoadedPercents[4] = (xhr.loaded / 15325152)/numberOfLoaders;
                //loadingVideo.currentTime = loadingVideo.duration * (xhr.loaded / 4593064);
                //console.log( "FAN: "+ ( xhr.loaded / 4593064 * 100 ) + '% loaded' );
        
            },
            // called when loading has errors
            ( error )=> {
        
                console.log( 'FAN: An error happened' + error);
        
            }
        )

        //Fan.glb
        scene.add(studio);
    },
    ( xhr )=> {
        /*if(isFinite((xhr.loaded / 4593064)/numberOfLoaders))
            currentLoadedPercents[0] = (xhr.loaded / 4593064)/numberOfLoaders;
        else{
            currentLoadedPercents[0] += 0.01;
        }*/
        currentLoadedPercents[0] = (xhr.loaded / 75320492)/numberOfLoaders;
		//console.log( ( xhr.loaded / 4593064 * 100 ) + '% loaded' );

	},
	// called when loading has errors
	( error )=> {

		console.log( 'An error happened' + error);

	}
)
function createTriggerElement(position, rotation, size, name, visible){
    let geo = new THREE.PlaneGeometry(size.x, size.y);
    let mat = new THREE.MeshBasicMaterial({transparent: true, opacity: 0});
    mat.side = THREE.DoubleSide;
    if(visible){
        mat.opacity = 1;
        mat.color.set(0xffffff); 
        mat.transparent = true;
        mat.map = new THREE.TextureLoader().load("./img/logo.png");
        mat.map.center.set(0.5,0.5);
        mat.map.rotation = -Math.PI/2;
    }
    let mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(position.x, position.y, position.z);
    mesh.rotation.set(rotation.x, rotation.y, rotation.z);
    mesh.name = name;
    /*if(visible){
        console.log(name);
        console.log(mesh);
        console.log("-------------------------");
    }*/
    return mesh;
}

function createCSS3DElement(position, rotation, size, name, htmlTag){
    let elem = document.createElement(htmlTag.name);
    for(let key in htmlTag){
        if(key != "name"){
            elem.key = htmlTag[key];
        }
    }
    elem.id = name;
    const object = new CSS3DObject(elem);
    object.position.set(position.x, position.y, position.z);
    object.rotation.set(rotation.x, rotation.y, rotation.z);
    object.scale.set(size.x, size.y, size.z);
    object.name = name;
    /*console.log("CSS3D " + name);
    console.log(object);
    console.log("-------------------------");*/
    return object;
}

let ImageChangeInterval;

function clickHandler(){
    raycaster.setFromCamera( pointer, camera );
    
        const intersects = raycaster.intersectObjects( studio.children, true );
        if(intersects.length > 0 && models["PersonalIMG"]["obj"].name == intersects[0].object.name){
            clearInterval(ImageChangeInterval);
            models["PersonalIMG"]["currentPersonalIMGIndex"] = (models["PersonalIMG"]["currentPersonalIMGIndex"] + 1) % models["PersonalIMG"]["textures"].length;
                
            models["PersonalIMG"]["obj"].material.map = models["PersonalIMG"]["textures"][models["PersonalIMG"]["currentPersonalIMGIndex"]];
            models["PersonalIMG"]["obj"].material.map.flipY = false;
            ImageChangeInterval = setInterval(()=>{
                models["PersonalIMG"]["currentPersonalIMGIndex"] = (models["PersonalIMG"]["currentPersonalIMGIndex"] + 1) % models["PersonalIMG"]["textures"].length;
                
                models["PersonalIMG"]["obj"].material.map = models["PersonalIMG"]["textures"][models["PersonalIMG"]["currentPersonalIMGIndex"]];
                models["PersonalIMG"]["obj"].material.map.flipY = false;
            }, 10000);
        }
        onClickRC(intersects);
        if(currentArea == "About us"){
            aboutClickHandler(intersects);
            return;
        }
        if(currentArea == "Prints"){
            printsClickHandler(intersects);
            return;
        }
        if(currentArea == "Coby TV"){
            cobyTVClickHandler(intersects)
            return;
        }
        if(currentArea == "Legenda"){
            legendaClickHandler(intersects);
            return;
        }
        if(currentArea == "Projects"){
            projectsClickHandler(intersects)
            return;
        }
        if(currentArea == "Contacts"){
            contactsClickHandler(intersects);
            return
        }
}

function onObjectLoaded(){
    document.querySelector('canvas').addEventListener("click", (event)=>{
        pointer.x = ( event.clientX / window.innerWidth ) * 2 - 1;
        pointer.y = - ( event.clientY / window.innerHeight ) * 2 + 1;
        clickHandler();
        
    },false);

    document.querySelector('canvas').addEventListener("touchend", (event)=>{
        pointer.x = ( event.changedTouches[0].clientX / window.innerWidth ) * 2 - 1;
        pointer.y = - ( event.changedTouches[0].clientY / window.innerHeight ) * 2 + 1;
        clickHandler();
        
    },false);

    function startTime() {
        var today = new Date();
        var hr = today.getHours();
        var min = today.getMinutes();
        var sec = today.getSeconds();
        let ap = (hr < 12) ? "<span>AM</span>" : "<span>PM</span>";
        hr = (hr == 0) ? 12 : hr;
        hr = (hr > 12) ? hr - 12 : hr;
        //Add a zero in front of numbers<10
        hr = checkTime(hr);
        min = checkTime(min);
        sec = checkTime(sec);
        currentTime = hr + ":" + min + ":" + sec + " " + ap;
        
        var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        var curWeekDay = days[today.getDay()];
        var curDay = today.getDate();
        var curMonth = months[today.getMonth()];
        var curYear = today.getFullYear();
        var date = curWeekDay+", "+curDay+" "+curMonth+" "+curYear;
        //currentTime += date;
        models["Projects"]["obj"].children[models["Projects"]["obj"].children.length-1].element.innerHTML = currentTime;
        var time = setTimeout(function(){ startTime() }, 500);
    }
    function checkTime(i) {
        if (i < 10) {
            i = "0" + i;
        }
        return i;
    }

    models["AboutUs"]["obj"].add(createTriggerElement(new THREE.Vector3(2.985,2.925,-2.174), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.232,0.02475), "about", false));
    models["AboutUs"]["obj"].add(createTriggerElement(new THREE.Vector3(2.985,2.925,-2.145), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.232,0.02475), "skills", false));
    models["AboutUs"]["obj"].add(createTriggerElement(new THREE.Vector3(2.985,2.925,-2.1155), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.232,0.02475), "experience", false));
    models["AboutUs"]["obj"].add(createTriggerElement(new THREE.Vector3(3.175,2.925,-1.71), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.278168,0.03795), "home", false));
    
    models["Prints"]["obj"].add(createTriggerElement(new THREE.Vector3(-0.365,-0.285,-0.01), new THREE.Vector3(0,0,0), new THREE.Vector2(0.1225,0.212), "2d-to-3d", false));
    models["Prints"]["obj"].add(createTriggerElement(new THREE.Vector3(-0.21,-0.1225,-0.01), new THREE.Vector3(0,0,0), new THREE.Vector2(0.1225,0.212), "prototyping", false));
    models["Prints"]["obj"].add(createTriggerElement(new THREE.Vector3(-0.36,-0.016,-0.01), new THREE.Vector3(0,0,0.06544984695), new THREE.Vector2(0.128625,0.2226), "toy-design", false));
    models["Prints"]["obj"].add(createTriggerElement(new THREE.Vector3(0.44,0.335,-0.01), new THREE.Vector3(0,0,0), new THREE.Vector2(0.079625,0.2544), "home", false));
    
    models["CobyTV"]["obj"].add(createTriggerElement(new THREE.Vector3(0.01,-0.6,0.25), new THREE.Vector3(0,Math.PI/2,0), new THREE.Vector2(0.15,0.075), "home", true));


    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-43.5,38,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "eva", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-36,38.3,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "GGDAO", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-36,30.3,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "visual", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-43.5,30,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "catalog", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-36,22.3,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "cobystudio", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-43.5,22,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(4,5.4), "print", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-45.4,13.2,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(5.775,1.8), "home", false))
    models["Projects"]["obj"].add(createTriggerElement(new THREE.Vector3(-3,19.95,0), new THREE.Vector3(0,0.17,0), new THREE.Vector2(6.16,1.8), "view", false))

    
    models["Contacts"]["obj"].add(createTriggerElement(new THREE.Vector3(-3.1185,-3.985,-2.85), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.06,0.12), "home", false));
    models["Contacts"]["obj"].add(createTriggerElement(new THREE.Vector3(-3.45, -3.985, -2.725), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector2(0.198,0.036), "mail-to-copy", false));
    models["Contacts"]["obj"].add(createTriggerElement(new THREE.Vector3(-3.105, -3.765, -2.295), new THREE.Vector3(Math.PI/3,0,0), new THREE.Vector2(0.0792,0.0252), "mail-send", false))
    models['Contacts']["obj"].add(createCSS3DElement(new THREE.Vector3(-3.295,-3.985,-2.685), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector3(0.002,-0.001,1), "mail-from", {name: "input",type: "text"}));
    models['Contacts']["obj"].add(createCSS3DElement(new THREE.Vector3(-3.295,-3.985,-2.645), new THREE.Vector3(Math.PI/2,0,0), new THREE.Vector3(0.002,-0.001,1), "mail-object", {name: "input",type: "text"}));
    models['Contacts']["obj"].add(createCSS3DElement(new THREE.Vector3(-3.29,-3.875,-2.5), new THREE.Vector3(Math.PI/3,0,0), new THREE.Vector3(0.00265,-0.0045,1), "mail-message", {name: "textarea", style:"resize:none"}));
    /*sendButton = createCSS3DElement(new THREE.Vector3(-3.1,-3.765,-2.295), new THREE.Vector3(Math.PI/3,0,0), new THREE.Vector3(0.00245,-0.002,1), "send-button", {name: "Button", style:"resize:none"});
    sendButton.element.innerHTML = "SEND";
    sendButton.element.classList.add("send-button");
    models['Contacts']["obj"].add(sendButton);*/
    models["Projects"]["obj"].add(createCSS3DElement(new THREE.Vector3(2.2,12.25,-14.1), new THREE.Vector3(0,0.17,0), new THREE.Vector3(0.047,0.065,1), "date-and-time", {name: "p", id:"date-time"})); 
    models['Contacts']["obj"].traverse(child=>{
        
        if(child.element){
            child.element.classList.add("non-display");
        }
    })
    ImageChangeInterval = setInterval(()=>{
        models["PersonalIMG"]["currentPersonalIMGIndex"] = (models["PersonalIMG"]["currentPersonalIMGIndex"] + 1) % models["PersonalIMG"]["textures"].length;
        
        models["PersonalIMG"]["obj"].material.map = models["PersonalIMG"]["textures"][models["PersonalIMG"]["currentPersonalIMGIndex"]];
        models["PersonalIMG"]["obj"].material.map.flipY = false;
    }, 10000);

    document.getElementById("start-button").addEventListener("click",()=>{
        //tweenToArea("3D view");

        document.getElementById("cover").style.display = "none";
        document.getElementById("start-button").style.display = "none";
        

        coffeAudio.volume = 0;
        coffeAudio.play();
        coffeAudio.loop = true;
        
        fanAudio.volume = 0;
        fanAudio.play();
        fanAudio.loop = true;
        
        faxAudio.volume = 0;
        faxAudio.play();
        faxAudio.loop = true;
        
        newKeyboard.volume = 0;
        newKeyboard.play();
        newKeyboard.loop = true;
        
        officeNoiseAudio.volume = 1;
        officeNoiseAudio.play();
        officeNoiseAudio.loop = true;
        
        oldKeyboard.volume = 0;
        oldKeyboard.play();
        oldKeyboard.loop = true;
    }, false);
    /*document.body.addEventListener("click", ()=>{
        console.log(camera);
        console.log(controls);
    })*/
    document.getElementById("loader").className = "fade-out"
    startTime();
}
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function onClickRC( intersects) {

	// calculate pointer position in normalized device coordinates
	// (-1 to +1) for both components

    if(intersects.length == 0){
        //tweenToArea("3D view");
    }
	for ( let i = 0; i < intersects.length; i ++ ) {
        //projects, prints, coby tv, contacts
		/*intersects[ i ].object.material.color.set( 0xff0000 );*/
        for(let j = 1; j< areasFinalPositions.length; j++){
            if(areasFinalPositions[j].meshNames.indexOf(intersects[ i ].object.name) > -1){
                tweenToArea(areasFinalPositions[j].name);
                return;
            }
        }

	}

}

function aboutClickHandler(intersects){
    if(intersects.length > 0 && intersects[0].object.name == models["AboutUs"]["obj"].name){
        mouseClick.pause();
        mouseClick.currentTime = 0;
        mouseClick.play();
    }
    for ( let i = 0; i < intersects.length; i ++ ) {
        if(["about", "skills", "experience"].indexOf(intersects[i].object.name) > -1){
            mouseClick.pause();
            mouseClick.currentTime = 0;
            mouseClick.play();
            models["AboutUs"]["obj"].material.map = new THREE.TextureLoader().load(models["AboutUs"]["textures"][intersects[i].object.name]["texture"]);
            models["AboutUs"]["obj"].material.map.flipY = false;
            models["AboutUs"]["obj"].material.emissive.set(0xbdbdbd);
            models["AboutUs"]["obj"].material.emissiveMap =  models["AboutUs"]["obj"].material.map;
            return;
        }
        if("home" == intersects[i].object.name){
            mouseClick.pause();
            mouseClick.currentTime = 0;
            mouseClick.play();
            tweenToArea("3D view");
            return;
        }
	}
}

function printsClickHandler(intersects){
    for ( let i = 0; i < intersects.length; i ++ ) {
        if(["2d-to-3d", "prototyping", "toy-design"].indexOf(intersects[i].object.name) > -1){
            writing.pause();
            writing.currentTime = 0;
            writing.play();
            models["Prints"]["textures"][intersects[i].object.name]["texture"].image.play();
            models["Prints"]["textures"][intersects[i].object.name]["texture"].image.currentTime = 0.1;
            setTimeout(()=>{
                models["Prints"]["obj"].material.map = models["Prints"]["textures"][intersects[i].object.name]["texture"];
                models["Prints"]["obj"].material.map.flipY = false; 
            }, 200);
                       
            return;
        }
        if("home" == intersects[i].object.name){                                    
            models["Prints"]["obj"].material.map.image.pause();
            models["Prints"]["obj"].material.map.image.currentTime = 0.1;
            tweenToArea("3D view");
            return;
        }
	}
}

function cobyTVClickHandler(intersects){
    for ( let i = 0; i < intersects.length; i ++ ) {
        if(intersects[i].object.name == models["CobyTV"]["obj"].name){
            startPlayingVideos();
            return;
        }
        if("home" == intersects[i].object.name){
            tweenToArea("3D view");
            return;
        }
    }
}

function legendaClickHandler(intersects){
    for ( let i = 0; i < intersects.length; i ++ ) {
        if(["About us", "Projects", "Prints", "Coby TV", "Contacts"].indexOf(intersects[i].object.name) > -1){
            tweenToArea(intersects[i].object.name);
            return;
        }
    }
}

function projectsClickHandler(intersects){
    if(intersects.length > 0 && intersects[0].object.name == models["Projects"]["obj"].name){
        mouseClick.pause();
        mouseClick.currentTime = 0;
        mouseClick.play();
    }
    for ( let i = 0; i < intersects.length; i ++ ) {
        if(["eva", "GGDAO", "catalog", "visual", "print", "cobystudio"].indexOf(intersects[i].object.name) > -1){
            mouseClick.pause();
            mouseClick.currentTime = 0;
            mouseClick.play();
            models["Projects"]["currentTextureName"] = intersects[i].object.name;
            models["Projects"]["textures"][intersects[i].object.name]["texture"].image.play();
            models["Projects"]["textures"][intersects[i].object.name]["texture"].image.currentTime = 0.1;
            setTimeout(()=>{
                models["Projects"]["obj"].material.map = models["Projects"]["textures"][intersects[i].object.name]["texture"];
                models["Projects"]["obj"].material.map.flipY = false; 
                models["Projects"]["obj"].material.emissiveMap =  models["Projects"]["obj"].material.map;
            }, 200);
            return;
        }
        if(intersects[i].object.name == "view"){
            if(models["Projects"]["currentTextureName"] != "screen")
            models["Projects"]["textures"][models["Projects"]["currentTextureName"]]["function"].call();
            return;
        }
        if("home" == intersects[i].object.name){
            mouseClick.pause();
            mouseClick.currentTime = 0;
            mouseClick.play();
            tweenToArea("3D view");
            return;
        }
	}
}

function contactsClickHandler(intersects){
    for ( let i = 0; i < intersects.length; i ++ ){
        if("home" == intersects[i].object.name){
            tweenToArea("3D view");
            return;
        }else if("mail-to-copy" == intersects[i].object.name){
            navigator.clipboard.writeText("info@cobystudio.it");
            document.getElementById("clipboard-tooltip").className = "";
            document.getElementById("clipboard-tooltip").style.display = "";
            setTimeout(()=>{
                document.getElementById("clipboard-tooltip").className = "fade-out";
            }, 1000);
        }else if("mail-send" == intersects[i].object.name){
            mailSendFront();

        }
    }
}

function tweenToArea(name){
    if(name == currentArea){
        return;
    }
    if(name != "3D view"){
        controls.maxAzimuthAngle = 2*Math.PI;
        controls.minAzimuthAngle = -2*Math.PI;
    }
    let timeToTween;
    if(name == "About us"){
        timeToTween = 2500;
    }
    let areaStartPosition;
    areasFinalPositions.forEach(areasFinalPosition => {
        if(areasFinalPosition.name == currentArea){
            areaStartPosition = areasFinalPosition;
        }
    });

    let areaFinalPosition;
    areasFinalPositions.forEach(areasFinalPosition => {
        if(areasFinalPosition.name == name){
            areaFinalPosition = areasFinalPosition;
            return;
        }
    });
    let cameraStartPosition = new THREE.Vector3(camera.position.x, camera.position.y, camera.position.z);
    let cameraFinalPosition = new THREE.Vector3(areaFinalPosition.position.x, areaFinalPosition.position.y, areaFinalPosition.position.z+15);
    new TWEEN.Tween(cameraStartPosition)
                .to(cameraFinalPosition, timeToTween)
                .onUpdate(()=>{
                    camera.position.set(cameraStartPosition.x, cameraStartPosition.y, cameraStartPosition.z);
                })
                .start();

    let controlsTargetStartPosition = new THREE.Vector3(controls.target.x, controls.target.y, controls.target.z);
    let controlsTargetFinalPosition = new THREE.Vector3(areaFinalPosition.target.x, areaFinalPosition.target.y, areaFinalPosition.target.z+15);
    new TWEEN.Tween(controlsTargetStartPosition)
                .to(controlsTargetFinalPosition, timeToTween)
                .onUpdate(()=>{
                    controls.target.set(controlsTargetStartPosition.x, controlsTargetStartPosition.y, controlsTargetStartPosition.z);
                })
                .start();
    let startVolumes = {};
    for(let key in areaStartPosition.volumes){
        startVolumes[key] = areaStartPosition.volumes[key];
    }
    let finalVolumes = areaFinalPosition.volumes;
    new TWEEN.Tween(startVolumes)
                .to(finalVolumes, timeToTween)
                .onUpdate(()=>{
                    coffeAudio.volume = startVolumes['coffe'];                    
                    fanAudio.volume = startVolumes['fan'];                    
                    faxAudio.volume = startVolumes['fax'];              
                    newKeyboard.volume = startVolumes['newKeyboard'];                   
                    oldKeyboard.volume = startVolumes['oldKeyboard'];  
                    cobytv.volume = startVolumes['cobytv'];  
                    models["CobyTV"]["obj"].material.map.image.volume = cobytv.volume;           
                })
                .onComplete(()=>{
                    if(name == "3D view"){
                        controls.maxAzimuthAngle = Math.PI/2.2;
                        //controls.minAzimuthAngle = 3 * Math.PI/36;
                        controls.minAzimuthAngle = -Math.PI/6;
                        controls.maxPolarAngle = Math.PI/2;
                    }
                    /*if(name == "Legenda"){
                        controls.maxAzimuthAngle = (Math.PI/36) *0.1;
                        controls.minAzimuthAngle = (Math.PI/36) * -0.1;
                    }*/
                    currentArea = areaFinalPosition.name;
                    if(currentArea == "Prints"){
                        models["Prints"]["obj"].material.map.image.play();
                    }

                    if(name != "Contacts"){
                        models['Contacts']["obj"].traverse(child=>{
                        
                            if(child.element){
                                child.element.className = "non-display";
                            }
                        })
                    }else{
                        models['Contacts']["obj"].traverse(child=>{
                        
                            if(child.element){
                                child.element.className = "displayed";
                            }
                        })
                    }

                    if(currentArea == "Coby TV" && !models["CobyTV"]["isPlayed"]){
                        setTimeout(()=>{
                            startPlayingVideos();
                        }, 1000)
                    }

                })
                .start();

}

function startPlayingVideos(){
    if(models["CobyTV"]["isPlayed"]){
        models["CobyTV"]["obj"].material.map.image.pause();
        models["CobyTV"]["obj"].material.map.currentTime = 0;
    }
    models["CobyTV"]["textures"]["glitch"]["texture"].image.play();
    models["CobyTV"]["textures"]["glitch"]["texture"].image.volume = cobytv.volume;
    
    models["CobyTV"]["obj"].children[0].visible = false;
    models["CobyTV"]["obj"].material.map = models["CobyTV"]["textures"]["glitch"]["texture"];
    models["CobyTV"]["obj"].material.map.flipY = false;
    models["CobyTV"]["isPlayed"] = true;
    
}

var animate = function() {
    if(loadingVideo.duration*0.99999 > loadingVideo.currentTime){
        let sumOfPercents = 0;
        currentLoadedPercents.forEach((percent, i) =>{
            sumOfPercents += percent;
        });
        loadingVideo.currentTime = loadingVideo.duration * sumOfPercents;
    }

    var delta = clock.getDelta();
    mixer.forEach(mix =>{
        mix.update(delta);
    });
    const canvas = renderer.domElement;
    renderer.setSize(window.innerWidth, window.innerHeight);
    rendererCSS.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    if(window.innerWidth < 620){
        camera.fov = 85;
    }else{
        camera.fov = 45;
    }
    camera.updateProjectionMatrix();
    renderer.render( scene, camera );
    rendererCSS.render(scene, camera);
    controls.update();
    TWEEN.update();
    
    requestAnimationFrame(animate);
};

function render() {
    renderer.render(scene, camera);
}

animate();

function mailSendFront(){
    let sender = document.getElementById("mail-from").value;
    let subject = document.getElementById("mail-object").value;
    let text = document.getElementById("mail-message").value;

    if(sender == "" || subject == "" || text == ""){
        document.getElementById("form-not-filled").className = "";
        document.getElementById("form-not-filled").style.display = "";
        setTimeout(()=>{
            document.getElementById("form-not-filled").className = "fade-out";
        }, 1000);
    }else{
        $.post("http://localhost/EarnGames-PHPTEST/mail-send.php", 
        {
            sender: sender,
            subject: subject,
            text: text
        })
        .done((response)=>{
            document.getElementById("email-sent").className = "";
            document.getElementById("email-sent").style.display = "";
            setTimeout(()=>{
                document.getElementById("email-sent").className = "fade-out";
            }, 1000);
        });
        //console.log("SEND MAIL");
    }
}