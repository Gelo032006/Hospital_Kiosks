(function () {
    'use strict';

    const NS = 'http://www.w3.org/2000/svg';
    const GROUND = 1;
    const SOUTH_Y = 520;
    const START_X = 850;
    const GROUND_ROOM_WIDTH = 82;
    const GROUND_ROOM_HEIGHT = 58;
    const GROUND_ROW_Y = [40,154,298,408,548];
    const GROUND_LEFT_ROOM_X = [30,124,218,312,406];
    const GROUND_RIGHT_ROOM_X = [708,802,896,990,1084];
    const GROUND_SERVICE_ROOM_X = [30,120,310,402,494,580,700,790,880,1090];
    // The main, side, and lobby halls follow the rectangular arrow path in the reference plan.
    const GROUND_HALLWAYS = [
        {x:64,y:130,w:1156,h:20,kind:'connector'},
        {x:220,y:242,w:860,h:44,kind:'main'},
        {x:64,y:500,w:1016,h:42,kind:'perimeter'},
        {x:220,y:286,w:44,h:214,kind:'cross'},
        {x:1036,y:286,w:44,h:256,kind:'cross'},
        {x:580,y:150,w:120,h:92,kind:'cross'},
        {x:64,y:270,w:156,h:28,kind:'cross'},
        {x:976,y:286,w:48,h:44,kind:'cross'},
        {x:1080,y:500,w:92,h:42,kind:'cross'}
    ];
    // Shared corridor geometry keeps the upper-floor route and the drawn hallway loop aligned.
    const UPPER_HALLWAYS = [
        {x:84,y:160,w:1064,h:60},
        {x:20,y:492,w:880,h:72},
        {x:84,y:190,w:28,h:374},
        {x:744,y:220,w:68,h:344},
        {x:1058,y:34,w:86,h:530},
        {x:812,y:350,w:248,h:70},
        {x:1038,y:426,w:20,h:82},
        {x:900,y:540,w:160,h:24},
        {x:1144,y:160,w:18,h:404},
        {x:12,y:540,w:12,h:150}
    ];

    function makeGroundRow(entries,row){
        const positions=row>=2?GROUND_SERVICE_ROOM_X: [...GROUND_LEFT_ROOM_X,...GROUND_RIGHT_ROOM_X];
        return entries.map((entry,index)=>Object.assign({x:positions[index],y:GROUND_ROW_Y[row],w:GROUND_ROOM_WIDTH,h:GROUND_ROOM_HEIGHT,track:'north'},entry));
    }
    const groundRooms = [
        ...makeGroundRow([
            {id:'female-public-toilet',name:'Female Public Toilet',mapLabel:'Female Public Toilet',category:'Facilities'},
            {id:'male-public-toilet',name:'Male Public Toilet',mapLabel:'Male Public Toilet',category:'Facilities'},
            {id:'utility-room',name:'Utility Room',mapLabel:'Utility Room',category:'Support'},
            {id:'service-parking',name:'Service Parking',mapLabel:'Service Parking',category:'Outdoor'},
            {id:'waste-collection',name:'Waste Collection',mapLabel:'Waste Collection',category:'Support'},
            {id:'opd-1',name:'OPD Clinic 1',mapLabel:'OPD Clinic 1',category:'Outpatient'},
            {id:'opd-2',name:'OPD Clinic 2',mapLabel:'OPD Clinic 2',category:'Outpatient'},
            {id:'opd-3',name:'OPD Clinic 3',mapLabel:'OPD Clinic 3',category:'Outpatient'},
            {id:'opd-4',name:'OPD Clinic 4',mapLabel:'OPD Clinic 4',category:'Outpatient'},
            {id:'staff-dining',name:'Staff Dining',mapLabel:'Staff Dining',category:'Support'}
        ],0),
        ...makeGroundRow([
            {id:'opd-5',name:'OPD Clinic 5',mapLabel:'OPD Clinic 5',category:'Outpatient'},
            {id:'opd-6',name:'OPD Clinic 6',mapLabel:'OPD Clinic 6',category:'Outpatient'},
            {id:'opd-pass-through',name:'Pass Through OPD Clinic',mapLabel:'Pass Through OPD Clinic',category:'Outpatient'},
            {id:'patient-waiting-room',name:'Patient Waiting Room',mapLabel:'Patient Waiting Room',category:'Patient Services'},
            {id:'opd-pharmacy',name:'OPD Pharmacy',mapLabel:'OPD Pharmacy',category:'Patient Services'},
            {id:'patient-toilet',name:'Patient Toilet',mapLabel:'Patient Toilet',category:'Facilities'},
            {id:'hmo',name:'HMO',mapLabel:'HMO',category:'Patient Services'},
            {id:'philhealth',name:'PhilHealth',mapLabel:'PhilHealth',category:'Patient Services'},
            {id:'receiving-window',name:'Receiving Window',mapLabel:'Receiving Window',category:'Patient Services'},
            {id:'echo-exam',name:'Echo Exam',mapLabel:'Echo Exam',category:'Diagnostics'}
        ],1),
        ...makeGroundRow([
            {id:'stress-test',name:'Stress Test / Treadmill',mapLabel:'Stress Test / Treadmill',category:'Diagnostics',x:300,y:GROUND_ROW_Y[4],w:GROUND_ROOM_WIDTH,h:GROUND_ROOM_HEIGHT,track:'south'},
            {id:'ultrasound',name:'Ultrasound',mapLabel:'Ultrasound',category:'Diagnostics'},
            {id:'ecg-ekg',name:'ECG / EKG',mapLabel:'ECG / EKG',category:'Diagnostics'},
            {id:'procedure-room',name:'Procedure Room',mapLabel:'Procedure Room',category:'Diagnostics'},
            {id:'reading-room',name:'Reading Room',mapLabel:'Reading Room',category:'Diagnostics'},
            {id:'control-room',name:'Control Room',mapLabel:'Control Room',category:'Support'},
            {id:'purchasing-office',name:'Purchasing Office',mapLabel:'Purchasing Office',category:'Administration'},
            {id:'records-room',name:'Records Room',mapLabel:'Records Room',category:'Records'},
            {id:'janitors-closet',name:"Janitor's Closet",mapLabel:"Janitor's Closet",category:'Support'},
            {id:'auto-clave-room',name:'Auto Clave Room',mapLabel:'Auto Clave Room',category:'Support'}
        ],2),
        ...makeGroundRow([
            {id:'central-sterile-supply',name:'Central Sterile Supply',mapLabel:'Central Sterile Supply',category:'Support'},
            {id:'electrical-auxiliary-room',name:'Electrical Auxiliary Room',mapLabel:'Electrical Auxiliary Room',category:'Support'},
            {id:'supply-room',name:'Supply Room',mapLabel:'Supply Room',category:'Support'},
            {id:'supply-receiving',name:'Supply Receiving',mapLabel:'Supply Receiving',category:'Support'},
            {id:'receiving-deck',name:'Receiving Deck',mapLabel:'Receiving Deck',category:'Access'},
            {id:'soiled-linen-holding',name:'Soiled Linen Holding',mapLabel:'Soiled Linen Holding',category:'Support'},
            {id:'supply-room-storage',name:'Supply Room (Storage)',mapLabel:'Supply Room Storage',category:'Support'},
            {id:'dressing-changing-area',name:'Dressing and Changing Area',mapLabel:'Dressing and Changing Area',category:'Patient Services'}
        ],3),
        {id:'garden-outdoor-area',name:'Garden / Outdoor Area',mapLabel:'Garden / Outdoor',category:'Outdoor',x:70,y:GROUND_ROW_Y[4],w:140,h:GROUND_ROOM_HEIGHT,track:'south'},
        {id:'porch',name:'Porch',mapLabel:'Porch',category:'Access',x:220,y:GROUND_ROW_Y[4],w:70,h:GROUND_ROOM_HEIGHT,track:'south'},
        {id:'stairs',name:'Stairs A',mapLabel:'Stairs A',category:'Floor connector',x:30,y:GROUND_ROW_Y[2],w:82,h:GROUND_ROOM_HEIGHT,track:'north'},
        {id:'emergency-exit',name:'Emergency Exit',mapLabel:'Emergency Exit',category:'Emergency',x:390,y:GROUND_ROW_Y[4],w:80,h:GROUND_ROOM_HEIGHT,track:'south'},
        {id:'ramp',name:'Ramp',mapLabel:'Ramp',category:'Floor connector',transport:'ramp',x:1172,y:160,w:34,h:450,track:'south',accessY:520},
        {id:'lobby',name:'Lobby',mapLabel:'Lobby',category:'Patient Services',x:580,y:GROUND_ROW_Y[4],w:180,h:GROUND_ROOM_HEIGHT,track:'south'},
        {id:'reception',name:'Reception',mapLabel:'Reception',category:'Patient Services',x:780,y:GROUND_ROW_Y[4],w:140,h:GROUND_ROOM_HEIGHT,track:'south'},
        {id:'elevator',name:'Elevator',mapLabel:'Elevator',category:'Floor connector',transport:'elevator',x:962,y:330,w:72,h:88,track:'south'},
        {id:'stairs-b',name:'Stairs B',mapLabel:'Stairs B',category:'Floor connector',x:890,y:GROUND_ROW_Y[3],w:82,h:GROUND_ROOM_HEIGHT,track:'north'}
    ].map(room=>Object.assign({floor:GROUND},room));

    const upperTemplate = [
        {id:'517a',suffix:'17A',name:'Room 517A',category:'Rooms',mapLabel:'517A',x:20,y:38,w:62,h:44,track:'north',accessY:145},
        {id:'517b',suffix:'17B',name:'Room 517B',category:'Rooms',mapLabel:'517B',x:20,y:86,w:62,h:48,track:'north',accessY:145},
        {id:'516',suffix:'16',name:'Room 516',category:'Rooms',mapLabel:'516',x:90,y:38,w:83,h:100,track:'north',accessY:145},
        {id:'518a',suffix:'18A',name:'Room 518A',category:'Rooms',mapLabel:'518A',x:20,y:145,w:62,h:40,track:'north',accessY:185},
        {id:'518b',suffix:'18B',name:'Room 518B',category:'Rooms',mapLabel:'518B',x:20,y:192,w:62,h:40,track:'south',accessY:232},
        {id:'507',suffix:'07',name:'Room 507',category:'Rooms',mapLabel:'507',x:178,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'506',suffix:'06',name:'Room 506',category:'Rooms',mapLabel:'506',x:275,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'505',suffix:'05',name:'Room 505',category:'Rooms',mapLabel:'505',x:372,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'504',suffix:'04',name:'Room 504',category:'Rooms',mapLabel:'504',x:469,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'503',suffix:'03',name:'Room 503',category:'Rooms',mapLabel:'503',x:566,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'502',suffix:'02',name:'Room 502',category:'Rooms',mapLabel:'502',x:663,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'501',suffix:'01',name:'Room 501',category:'Rooms',mapLabel:'501',x:760,y:38,w:93,h:100,track:'north',accessY:145},
        {id:'purchasing',name:'Purchasing Office',category:'Administration',mapLabel:'Purchasing Office',x:950,y:38,w:96,h:112,track:'north',accessY:150},
        {id:'stairs-a',name:'Stairs A',category:'Floor connector',mapLabel:'Stairs A',x:20,y:250,w:62,h:85,track:'south',accessY:335},
        {id:'stairs-b',name:'Stairs B',category:'Floor connector',mapLabel:'Stairs B',x:20,y:340,w:62,h:85,track:'south',accessY:425},
        {id:'equipment',name:'Equipment',category:'Nursing',mapLabel:'Equipment',x:110,y:250,w:65,h:88,track:'south',accessY:338},
        {id:'pantry',name:'Pantry',category:'Nursing',mapLabel:'Pantry',x:180,y:250,w:65,h:88,track:'south',accessY:338},
        {id:'stock-room-1',name:'Stock Room 1',category:'Nursing',mapLabel:'Stock Room 1',x:110,y:344,w:65,h:90,track:'south',accessY:434},
        {id:'stock-room-2',name:'Stock Room 2',category:'Nursing',mapLabel:'Stock Room 2',x:180,y:344,w:65,h:90,track:'south',accessY:434},
        {id:'nurse-station',name:'Nurse Station',category:'Nursing',mapLabel:'Nurse Station',x:252,y:258,w:258,h:176,track:'south',accessY:434},
        {id:'head-nurse',name:'Head Nurse',category:'Nursing',mapLabel:'Head Nurse',x:515,y:258,w:112,h:88,track:'south',accessY:346},
        {id:'staff-pantry',name:'Staff Pantry',category:'Nursing',mapLabel:'Staff Pantry',x:632,y:258,w:112,h:88,track:'south',accessY:346},
        {id:'shelves',name:'Shelves',category:'Nursing',mapLabel:'Shelves',x:632,y:352,w:112,h:56,track:'south',accessY:408},
        {id:'519a',suffix:'19A',name:'Room 519A',category:'Rooms',mapLabel:'519A',x:20,y:430,w:62,h:28,track:'south',accessY:458},
        {id:'519b',suffix:'19B',name:'Room 519B',category:'Rooms',mapLabel:'519B',x:20,y:462,w:62,h:28,track:'south',accessY:490},
        {id:'elevator',name:'Elevator',category:'Floor connector',mapLabel:'Elevator',transport:'elevator',x:950,y:330,w:96,h:88,track:'south',accessY:418},
        {id:'laundry',name:'Laundry',category:'Support',mapLabel:'Laundry',x:942,y:426,w:96,h:82,track:'south',accessY:508},
        {id:'ramp',name:'Ramp',category:'Floor connector',mapLabel:'Ramp',transport:'ramp',x:1162,y:160,w:54,h:450,track:'south',accessY:520},
        {id:'521',suffix:'21',name:'Room 521',category:'Rooms',mapLabel:'521',x:90,y:570,w:83,h:62,track:'south',accessY:570},
        {id:'520a',suffix:'20A',name:'Room 520A',category:'Rooms',mapLabel:'520A',x:20,y:558,w:62,h:34,track:'south',accessY:558},
        {id:'520b',suffix:'20B',name:'Room 520B',category:'Rooms',mapLabel:'520B',x:20,y:598,w:62,h:34,track:'south',accessY:598},
        {id:'515',suffix:'15',name:'Room 515',category:'Rooms',mapLabel:'515',x:180,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'514',suffix:'14',name:'Room 514',category:'Rooms',mapLabel:'514',x:280,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'512',suffix:'12',name:'Room 512',category:'Rooms',mapLabel:'512',x:380,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'511',suffix:'11',name:'Room 511',category:'Rooms',mapLabel:'511',x:480,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'510',suffix:'10',name:'Room 510',category:'Rooms',mapLabel:'510',x:580,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'509',suffix:'09',name:'Room 509',category:'Rooms',mapLabel:'509',x:680,y:570,w:96,h:62,track:'south',accessY:570},
        {id:'508',suffix:'08',name:'Room 508',category:'Rooms',mapLabel:'508',x:780,y:570,w:96,h:62,track:'south',accessY:570}
    ];

    function upperRoomsForFloor(floor) {
        return upperTemplate.filter(template=>template.id!=='laundry'||floor===5).map(template => {
            const room=Object.assign({},template,{floor,id:'floor-'+floor+'-'+template.id});
            if(template.suffix){room.name='Room '+floor+template.suffix;room.mapLabel=String(floor)+template.suffix;}
            return room;
        });
    }
    const floorNames={1:'Ground Floor',2:'Floor 2',3:'Floor 3',4:'Floor 4',5:'Floor 5'};
    const allPlaces=[...groundRooms,...[2,3,4,5].flatMap(upperRoomsForFloor)];
    const allPlaceById=new Map(allPlaces.map(place=>[place.id,place]));
    let rooms=groundRooms;
    let roomById=new Map(rooms.map(room=>[room.id,room]));
    let activeFloor=GROUND;
    let selectedId=null;
    let transferMode='elevator';
    let zoom=1;
    let is3d=true;
    let panX=0,panY=0,panPointer=null;

    const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    const categoryIcon=category=>({Outpatient:'+',Diagnostics:'⌕',Records:'▤',Administration:'▣',Facilities:'⌂','Patient Care':'♡','Patient Services':'✦',Support:'•',Rooms:'▢',Nursing:'+', 'Floor connector':'↕'})[category]||'•';
    const mapSvg=document.getElementById('map-svg');
    const viewport=document.getElementById('map-viewport');
    const panLayer=document.getElementById('map-pan-layer');
    const list=document.getElementById('destination-list');
    const search=document.getElementById('destination-search');
    const clearSearch=document.getElementById('clear-search');

    function svgElement(tag,attributes,parent){
        const node=document.createElementNS(NS,tag);
        Object.entries(attributes||{}).forEach(([key,value])=>node.setAttribute(key,value));
        if(parent)parent.appendChild(node);
        return node;
    }
    function wrapLabel(text,maxCharacters){
        const lines=[];let line='';
        String(text).split(/\s+/).forEach(word=>{
            if(line&&(line+' '+word).length>maxCharacters){lines.push(line);line=word;}
            else line=line?line+' '+word:word;
        });
        if(line)lines.push(line);
        return lines;
    }
    function addRoom(room,extrusionLayer){
        const depthX=ROOM_DEPTH_X,depthY=ROOM_DEPTH_Y,x=room.x,y=room.y,w=room.w,h=room.h;
        svgElement('polygon',{points:`${x},${y+h} ${x+depthX},${y+h+depthY} ${x+w+depthX},${y+h+depthY} ${x+w},${y+h}`,class:'map-room-extrusion-front'},extrusionLayer);
        svgElement('polygon',{points:`${x+w},${y} ${x+w+depthX},${y+depthY} ${x+w+depthX},${y+h+depthY} ${x+w},${y+h}`,class:'map-room-extrusion-side'},extrusionLayer);
        const group=svgElement('g',{class:'map-room'+(room.transport?' map-connector':''),'data-room-id':room.id,'data-category':room.category,'data-transport':room.transport||'',role:'button',tabindex:'0','aria-pressed':'false','aria-label':room.name+', '+floorNames[room.floor]+', choose as destination'},mapSvg);
        room.entrance={x:room.x+room.w/2,y:room.accessY==null?(room.track==='north'?room.y+room.h:room.y):room.accessY};
        svgElement('rect',{x,y,width:w,height:h,rx:7,class:'map-room-face'},group);
        svgElement('rect',{x:x+4,y:y+4,width:w-8,height:h-8,rx:5,class:'map-room-inner'},group);
        const fontSize=w<76?9:w<94?10:11;
        const lines=wrapLabel(room.mapLabel||room.name,Math.max(7,Math.floor((w-12)/(fontSize*.63))));
        const label=svgElement('text',{x:x+w/2,y:y+h/2-(lines.length-1)*7,class:'map-room-label','font-size':fontSize},group);
        lines.forEach((line,index)=>{const span=svgElement('tspan',{x:x+w/2,dy:index===0?0:14},label);span.textContent=line;});
        if(lines.length<=3){
            if(room.mapLabel!==room.name && room.floor>1 && room.suffix){
                const category=svgElement('text',{x:x+w/2,y:y+h-9,class:'map-room-category'},group);
                category.textContent='FLOOR '+room.floor;
            }else if(room.category!=='Rooms'){
                const category=svgElement('text',{x:x+w/2,y:y+h-9,class:'map-room-category'},group);
                category.textContent=room.category.toUpperCase();
            }
        }
    }
    function addCorridorLabel(text,x,y){
        const label=svgElement('text',{x,y,class:'map-hall-label'},mapSvg);
        label.textContent=text;
    }
    function drawDefs(){
        const defs=svgElement('defs',{},mapSvg);
        const pattern=svgElement('pattern',{id:'mapTiles',width:32,height:32,patternUnits:'userSpaceOnUse'},defs);
        svgElement('path',{d:'M 32 0 L 0 0 0 32',fill:'none',stroke:'#d5e2d1','stroke-width':1},pattern);
        const shadow=svgElement('filter',{id:'mapShadow',x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);
        svgElement('feDropShadow',{dx:0,dy:3,stdDeviation:3,'flood-color':'#16432c','flood-opacity':'.23'},shadow);
        const marker=svgElement('marker',{id:'routeArrow',viewBox:'0 0 14 14',refX:12,refY:7,markerWidth:12,markerHeight:12,orient:'auto-start-reverse',markerUnits:'userSpaceOnUse'},defs);
        svgElement('path',{d:'M 1 1 L 13 7 L 1 13 z',fill:'#e98312'},marker);
    }
    function addFloorBase(){
        svgElement('rect',{x:12,y:28,width:1256,height:684,rx:25,class:'map-floor-base'},mapSvg);
        svgElement('rect',{x:20,y:36,width:1240,height:676,rx:20,class:'map-tile-grid'},mapSvg);
    }
    function drawGroundCorridors(){
        GROUND_HALLWAYS.forEach(hallway=>svgElement('rect',{x:hallway.x,y:hallway.y,width:hallway.w,height:hallway.h,rx:0,class:hallway.kind==='cross'?'map-cross-corridor':'map-corridor'},mapSvg));
        addCorridorLabel('NORTH HALLWAY',640,140);
        addCorridorLabel('MAIN HALLWAY',650,270);
        addCorridorLabel('LOBBY HALLWAY',650,520);
    }
    function drawGroundEntrance(){
        const entrance=svgElement('g',{'aria-label':'Main entrance below the Lobby',class:'map-ground-entrance'},mapSvg);
        svgElement('path',{d:'M 660 642 L 670 632 L 680 642 M 670 632 L 670 646',class:'map-ground-entrance-arrow'},entrance);
        svgElement('path',{d:'M 632 678 L 632 650 L 708 650 L 708 678',class:'map-ground-entrance-frame'},entrance);
        svgElement('rect',{x:638,y:654,width:30,height:24,rx:2,class:'map-ground-entrance-door'},entrance);
        svgElement('rect',{x:672,y:654,width:30,height:24,rx:2,class:'map-ground-entrance-door'},entrance);
        svgElement('circle',{cx:663,cy:666,r:1.8,class:'map-ground-entrance-handle'},entrance);
        svgElement('circle',{cx:677,cy:666,r:1.8,class:'map-ground-entrance-handle'},entrance);
        const label=svgElement('text',{x:670,y:699,class:'map-ground-entrance-label'},entrance);
        label.textContent='MAIN ENTRANCE';
    }
    function drawUpperCorridors(){
        UPPER_HALLWAYS.forEach((hallway,index)=>svgElement('rect',{x:hallway.x,y:hallway.y,width:hallway.w,height:hallway.h,rx:index===0||index===1?15:8,class:index===0||index===1?'map-corridor':'map-cross-corridor'},mapSvg));
        addCorridorLabel('NORTH HALLWAY',500,198);
        addCorridorLabel('SOUTH HALLWAY',460,536);
        addCorridorLabel('ELEVATOR LANDING',870,383);
        const floorText=svgElement('text',{x:1174,y:130,class:'map-hall-label'},mapSvg);
        floorText.textContent='RAMP ACCESS';
    }
    function addStartMarker(point,label){
        const group=svgElement('g',{'aria-label':label,class:'map-kiosk-marker'},mapSvg);
        svgElement('circle',{cx:point.x,cy:point.y,r:24,class:'map-kiosk-halo'},group);
        svgElement('circle',{cx:point.x,cy:point.y,r:12,class:'map-kiosk-pin'},group);
        const letter=svgElement('text',{x:point.x,y:point.y+4,class:'map-kiosk-letter'},group);
        letter.textContent=label.includes('Kiosk')?'K':label.includes('Ramp')?'R':'E';
        const text=svgElement('text',{x:point.x,y:point.y-30,class:'map-kiosk-label'},group);
        text.textContent=label.toUpperCase();
    }
    function floorStartPlace(floor,mode){
        if(floor===GROUND)return {id:'kiosk-start',name:'Kiosk at Reception',track:'south',entrance:{x:START_X,y:SOUTH_Y}};
        return rooms.find(room=>room.transport===mode);
    }
    function drawBase(floor){
        mapSvg.innerHTML='';
        mapSvg.setAttribute('aria-label','Interactive Building 2 '+floorNames[floor]+' floor plan');
        svgElement('title',{},mapSvg).textContent='Building 2 · '+floorNames[floor]+'; select a room to route from the kiosk.';
        svgElement('desc',{},mapSvg).textContent='An interactive 3D-style floor map with selectable rooms, floor connectors, and a highlighted route.';
        drawDefs();addFloorBase();
        if(floor===GROUND)drawGroundCorridors();else drawUpperCorridors();
        const extrusionLayer=svgElement('g',{class:'map-room-extrusions'},mapSvg);
        rooms.forEach(room=>addRoom(room,extrusionLayer));
        if(floor===GROUND)drawGroundEntrance();
        const start=floorStartPlace(floor,transferMode);
        if(start){
            const label=floor===GROUND?'Kiosk at Reception':(transferMode==='ramp'?'Ramp on Floor '+floor:'Elevator on Floor '+floor);
            addStartMarker(start.entrance,label);
        }
        refreshRoute();
    }
    const ROUTE_GRID=4;
    const ROUTE_COLUMNS=320;
    const ROUTE_ROWS=180;
    const ROUTE_MARGIN=2;
    const ROUTE_DOOR_OFFSET=8;
    const ROOM_DEPTH_X=7;
    const ROOM_DEPTH_Y=26;
    const ROOM_EDGE=2;
    const GROUND_ROUTE_ACCESS_BUFFER=12;
    const routeCellPoint=index=>({x:(index%ROUTE_COLUMNS)*ROUTE_GRID+2,y:Math.floor(index/ROUTE_COLUMNS)*ROUTE_GRID+2});
    const roomRouteBounds=room=>({left:room.x-ROOM_EDGE,top:room.y-ROOM_EDGE,right:room.x+room.w+ROOM_DEPTH_X+ROOM_EDGE,bottom:room.y+room.h+ROOM_DEPTH_Y+ROOM_EDGE});
    function isPreferredHallway(point){
        const hallways=activeFloor===GROUND?GROUND_HALLWAYS:UPPER_HALLWAYS;
        return hallways.some(hallway=>point.x>=hallway.x&&point.x<=hallway.x+hallway.w&&point.y>=hallway.y&&point.y<=hallway.y+hallway.h);
    }
    function isInsideGroundWalkway(point){
        return GROUND_HALLWAYS.some(hallway=>point.x>=hallway.x-GROUND_ROUTE_ACCESS_BUFFER&&point.x<=hallway.x+hallway.w+GROUND_ROUTE_ACCESS_BUFFER&&point.y>=hallway.y-GROUND_ROUTE_ACCESS_BUFFER&&point.y<=hallway.y+hallway.h+GROUND_ROUTE_ACCESS_BUFFER);
    }
    function routeStepCost(point){return isPreferredHallway(point)?1:activeFloor===GROUND?8:4;}
    function routePathScore(points){
        let score=0;
        for(let index=1;index<points.length;index++){
            const a=points[index-1],b=points[index],distance=Math.hypot(b.x-a.x,b.y-a.y),steps=Math.max(1,Math.ceil(distance/ROUTE_GRID));
            for(let step=0;step<steps;step++){
                const ratio=(step+.5)/steps,point={x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio};
                score+=distance/steps*routeStepCost(point);
            }
        }
        return score;
    }
    function routeCellIndex(point){
        const column=Math.max(0,Math.min(ROUTE_COLUMNS-1,Math.round((point.x-2)/ROUTE_GRID)));
        const row=Math.max(0,Math.min(ROUTE_ROWS-1,Math.round((point.y-2)/ROUTE_GRID)));
        return row*ROUTE_COLUMNS+column;
    }
    function isPointBlocked(point,excludedIds){
        if(point.x<14||point.x>1266||point.y<30||point.y>706)return true;
        return rooms.some(room=>{
            if(excludedIds.has(room.id))return false;
            const bounds=roomRouteBounds(room);
            return point.x>bounds.left-ROUTE_MARGIN&&point.x<bounds.right+ROUTE_MARGIN&&point.y>bounds.top-ROUTE_MARGIN&&point.y<bounds.bottom+ROUTE_MARGIN;
        });
    }
    function segmentIsClear(a,b,excludedIds){
        const distance=Math.hypot(b.x-a.x,b.y-a.y),steps=Math.max(1,Math.ceil(distance/(ROUTE_GRID/2)));
        for(let step=0;step<=steps;step++){
            const ratio=step/steps;
            if(isPointBlocked({x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio},excludedIds))return false;
        }
        return true;
    }
    function createRouteGrid(excludedIds){
        const blocked=new Uint8Array(ROUTE_COLUMNS*ROUTE_ROWS);
        for(let row=0;row<ROUTE_ROWS;row++){
            const y=row*ROUTE_GRID+2;
            for(let column=0;column<ROUTE_COLUMNS;column++){
                const x=column*ROUTE_GRID+2,index=row*ROUTE_COLUMNS+column;
                if(x<14||x>1266||y<30||y>706||(activeFloor===GROUND&&!isInsideGroundWalkway({x,y})))blocked[index]=1;
            }
        }
        rooms.forEach(room=>{
            if(excludedIds.has(room.id))return;
            const bounds=roomRouteBounds(room);
            const minColumn=Math.max(0,Math.floor((bounds.left-ROUTE_MARGIN-2)/ROUTE_GRID));
            const maxColumn=Math.min(ROUTE_COLUMNS-1,Math.ceil((bounds.right+ROUTE_MARGIN-2)/ROUTE_GRID));
            const minRow=Math.max(0,Math.floor((bounds.top-ROUTE_MARGIN-2)/ROUTE_GRID));
            const maxRow=Math.min(ROUTE_ROWS-1,Math.ceil((bounds.bottom+ROUTE_MARGIN-2)/ROUTE_GRID));
            for(let row=minRow;row<=maxRow;row++){
                const y=row*ROUTE_GRID+2;
                for(let column=minColumn;column<=maxColumn;column++){
                    const x=column*ROUTE_GRID+2;
                    if(x>bounds.left-ROUTE_MARGIN&&x<bounds.right+ROUTE_MARGIN&&y>bounds.top-ROUTE_MARGIN&&y<bounds.bottom+ROUTE_MARGIN)blocked[row*ROUTE_COLUMNS+column]=1;
                }
            }
        });
        return blocked;
    }
    function pushRouteHeap(heap,item){
        let index=heap.length;heap.push(item);
        while(index>0){
            const parent=Math.floor((index-1)/2);
            if(heap[parent].score<=item.score)break;
            heap[index]=heap[parent];index=parent;
        }
        heap[index]=item;
    }
    function popRouteHeap(heap){
        const first=heap[0],last=heap.pop();
        if(heap.length){
            let index=0;
            while(true){
                const left=index*2+1,right=left+1;
                if(left>=heap.length)break;
                const child=right<heap.length&&heap[right].score<heap[left].score?right:left;
                if(heap[child].score>=last.score)break;
                heap[index]=heap[child];index=child;
            }
            heap[index]=last;
        }
        return first;
    }
    function nearestRouteCell(point,blocked,excludedIds){
        const center=routeCellIndex(point),centerColumn=center%ROUTE_COLUMNS,centerRow=Math.floor(center/ROUTE_COLUMNS);
        let nearest=null,nearestDistance=Infinity;
        for(let radius=0;radius<=8;radius++){
            for(let row=Math.max(0,centerRow-radius);row<=Math.min(ROUTE_ROWS-1,centerRow+radius);row++){
                for(let column=Math.max(0,centerColumn-radius);column<=Math.min(ROUTE_COLUMNS-1,centerColumn+radius);column++){
                    if(Math.max(Math.abs(column-centerColumn),Math.abs(row-centerRow))!==radius)continue;
                    const index=row*ROUTE_COLUMNS+column;
                    if(blocked[index])continue;
                    const cell=routeCellPoint(index),distance=(cell.x-point.x)**2+(cell.y-point.y)**2;
                    if(distance<nearestDistance&&segmentIsClear(point,cell,excludedIds)){nearest=index;nearestDistance=distance;}
                }
            }
            if(nearest!==null)return nearest;
        }
        return null;
    }
    function findGridRoute(start,goal,blocked,excludedIds){
        const startIndex=nearestRouteCell(start,blocked,excludedIds),goalIndex=nearestRouteCell(goal,blocked,excludedIds);
        if(startIndex===null||goalIndex===null)return [];
        const count=ROUTE_COLUMNS*ROUTE_ROWS,gScore=new Float32Array(count),cameFrom=new Int32Array(count),closed=new Uint8Array(count);
        gScore.fill(Infinity);cameFrom.fill(-1);gScore[startIndex]=0;
        const goalPoint=routeCellPoint(goalIndex),heuristic=index=>{
            const point=routeCellPoint(index);return Math.abs(point.x-goalPoint.x)+Math.abs(point.y-goalPoint.y);
        };
        const open=[];pushRouteHeap(open,{index:startIndex,cost:0,score:heuristic(startIndex)});
        while(open.length){
            const current=popRouteHeap(open),index=current.index;
            if(closed[index]||current.cost!==gScore[index])continue;
            if(index===goalIndex){
                const cells=[];let cursor=index;
                while(cursor!==-1){cells.unshift(routeCellPoint(cursor));cursor=cameFrom[cursor];}
                const points=[start,...cells,goal];
                return simplifyPoints(points.filter((point,position)=>position===0||point.x!==points[position-1].x||point.y!==points[position-1].y));
            }
            closed[index]=1;
            const row=Math.floor(index/ROUTE_COLUMNS),column=index%ROUTE_COLUMNS;
            const neighbors=[];
            if(column>0)neighbors.push(index-1);
            if(column<ROUTE_COLUMNS-1)neighbors.push(index+1);
            if(row>0)neighbors.push(index-ROUTE_COLUMNS);
            if(row<ROUTE_ROWS-1)neighbors.push(index+ROUTE_COLUMNS);
            neighbors.forEach(next=>{
                if(blocked[next]||closed[next])return;
                const nextPoint=routeCellPoint(next);
                const nextCost=current.cost+ROUTE_GRID*routeStepCost(nextPoint);
                if(nextCost>=gScore[next])return;
                gScore[next]=nextCost;cameFrom[next]=index;
                pushRouteHeap(open,{index:next,cost:nextCost,score:nextCost+heuristic(next)});
            });
        }
        return [];
    }
    function roomDoorApproaches(room){
        const approaches=[],bounds=roomRouteBounds(room);
        [.25,.5,.75].forEach(ratio=>{
            const x=room.x+room.w*ratio,y=room.y+room.h*ratio;
            approaches.push({door:{x,y:room.y},outside:{x,y:room.y-ROUTE_DOOR_OFFSET}});
            approaches.push({door:{x:x+ROOM_DEPTH_X/2,y:bounds.bottom},outside:{x:x+ROOM_DEPTH_X/2,y:bounds.bottom+ROUTE_DOOR_OFFSET}});
            approaches.push({door:{x:room.x,y},outside:{x:room.x-ROUTE_DOOR_OFFSET,y}});
            approaches.push({door:{x:bounds.right,y:y+ROOM_DEPTH_Y/2},outside:{x:bounds.right+ROUTE_DOOR_OFFSET,y:y+ROOM_DEPTH_Y/2}});
        });
        return approaches;
    }
    function doorHasArrowClearance(door,sourceId,targetId){
        const arrowClearance=8;
        return !rooms.some(room=>{
            if(room.id===sourceId||room.id===targetId)return false;
            const bounds=roomRouteBounds(room);
            return door.x>bounds.left-arrowClearance&&door.x<bounds.right+arrowClearance&&door.y>bounds.top-arrowClearance&&door.y<bounds.bottom+arrowClearance;
        });
    }
    function simplifyPoints(points){
        if(points.length<3)return points;
        const result=[points[0]];
        for(let i=1;i<points.length-1;i++){
            const a=result[result.length-1],b=points[i],c=points[i+1];
            if(!((a.x===b.x&&b.x===c.x)||(a.y===b.y&&b.y===c.y)))result.push(b);
        }
        result.push(points[points.length-1]);
        return result;
    }
    function routeBetween(startPlace,destination){
        const sourceRoom=rooms.find(room=>room.id===startPlace.id);
        const sourceId=sourceRoom?sourceRoom.id:null;
        const excludedIds=new Set(sourceId?[sourceId]:[]);
        if(destination.transport)excludedIds.add(destination.id);
        const blocked=createRouteGrid(excludedIds);
        if(destination.transport){
            return {points:findGridRoute(startPlace.entrance,destination.entrance,blocked,excludedIds)};
        }
        let bestPoints=[],bestDistance=Infinity;
        roomDoorApproaches(destination).forEach(approach=>{
            if(activeFloor===GROUND&&!isInsideGroundWalkway(approach.outside))return;
            if(!doorHasArrowClearance(approach.door,sourceId,destination.id))return;
            const points=findGridRoute(startPlace.entrance,approach.outside,blocked,excludedIds);
            if(!points.length||!segmentIsClear(approach.outside,approach.door,new Set([sourceId,destination.id].filter(Boolean))))return;
            const candidate=simplifyPoints([...points,approach.door]);
            const distance=routePathScore(candidate);
            if(distance<bestDistance){bestDistance=distance;bestPoints=candidate;}
        });
        return {points:bestPoints};
    }
    function clearRouteLayer(){
        mapSvg.querySelector('.map-route-layer')?.remove();
        mapSvg.querySelectorAll('.map-room.is-selected,.map-room.is-route-endpoint').forEach(node=>{
            node.classList.remove('is-selected','is-route-endpoint');
            node.setAttribute('aria-pressed','false');
        });
    }
    function makeDirections(route,startLabel,destinationLabel){
        const steps=['Start at '+startLabel+'.'];
        let previousDirection='';
        for(let i=1;i<route.points.length;i++){
            const a=route.points[i-1],b=route.points[i];
            const dx=b.x-a.x,dy=b.y-a.y;
            if(Math.hypot(dx,dy)<8)continue;
            const direction=Math.abs(dx)>Math.abs(dy)?(dx<0?'west':'east'):(dy<0?'north':'south');
            if(direction!==previousDirection){
                steps.push((previousDirection?'At the next turn, ':'Continue ')+direction+' along the hallway.');
                previousDirection=direction;
            }
        }
        steps.push('Follow the arrows to '+destinationLabel+'.');
        return steps;
    }
    function drawRoute(route,startLabel,destinationLabel,targetRoom){
        if(!route.points.length)return false;
        const pathData=route.points.map((point,index)=>(index?'L ':'M ')+point.x+' '+point.y).join(' ');
        const layer=svgElement('g',{class:'map-route-layer','aria-label':'Highlighted route to '+destinationLabel},mapSvg);
        svgElement('path',{d:pathData,class:'map-route-glow'},layer);
        svgElement('path',{d:pathData,class:'map-route-line'},layer);
        svgElement('path',{d:pathData,class:'map-route-flow'},layer);
        const end=route.points[route.points.length-1];
        svgElement('circle',{cx:end.x,cy:end.y,r:6,class:'map-destination-pin'},layer);
        const label=svgElement('text',{x:end.x,y:end.y-12,class:'map-destination-label'},layer);
        label.textContent=targetRoom.mapLabel||destinationLabel;
        const group=mapSvg.querySelector('[data-room-id="'+targetRoom.id+'"]');
        group?.classList.add('is-route-endpoint');
        group?.setAttribute('aria-pressed','true');
        const marker=mapSvg.querySelector('.map-kiosk-marker');
        if(marker)mapSvg.appendChild(marker);
        document.getElementById('route-directions').innerHTML=makeDirections(route,startLabel,destinationLabel).map(step=>'<li>'+escapeHtml(step)+'</li>').join('');
        return true;
    }
    function transferRoom(floor,mode){return rooms.find(room=>room.floor===floor&&room.transport===mode);}
    function updateInterfloorPanel(destination){
        const panel=document.getElementById('interfloor-route');
        const isInterfloor=destination.floor>GROUND;
        panel.hidden=!isInterfloor;
        if(!isInterfloor)return;
        panel.querySelectorAll('[data-transfer-mode]').forEach(button=>button.classList.toggle('active',button.dataset.transferMode===transferMode));
        const connectorName=transferMode==='ramp'?'Ramp':'Elevator';
        document.getElementById('floor-transfer-copy').textContent='From the Ground Floor, follow the kiosk route to the '+connectorName.toLowerCase()+', then continue to '+floorNames[destination.floor]+'.';
        const groundButton=document.getElementById('show-ground-route');
        groundButton.textContent='Ground Floor · Kiosk to '+connectorName;
        groundButton.dataset.showFloor='1';
        groundButton.setAttribute('aria-current',activeFloor===GROUND?'step':'false');
        const destinationButton=document.getElementById('show-destination-route');
        destinationButton.textContent=floorNames[destination.floor]+' · '+connectorName+' to '+destination.name.replace(/^Room /,'');
        destinationButton.dataset.showFloor=String(destination.floor);
        destinationButton.setAttribute('aria-current',activeFloor===destination.floor?'step':'false');
    }
    function refreshRoute(){
        clearRouteLayer();
        if(!selectedId)return;
        const destination=allPlaceById.get(selectedId);
        if(!destination)return;
        document.getElementById('route-empty').hidden=true;
        document.getElementById('route-details').hidden=false;
        document.getElementById('route-destination-name').textContent=destination.name+' · '+floorNames[destination.floor];
        updateInterfloorPanel(destination);
        const directions=document.getElementById('route-directions');
        let route=null,start=null,target=null,startLabel='';
        if(destination.floor===GROUND&&activeFloor===GROUND){
            start=floorStartPlace(GROUND,transferMode);target=roomById.get(destination.id);startLabel='the kiosk near Reception';
        }else if(destination.floor>GROUND&&activeFloor===GROUND){
            start=floorStartPlace(GROUND,transferMode);target=transferRoom(GROUND,transferMode);startLabel='the kiosk near Reception';
        }else if(destination.floor>GROUND&&activeFloor===destination.floor){
            start=floorStartPlace(activeFloor,transferMode);target=roomById.get(destination.id);startLabel='the '+(transferMode==='ramp'?'Ramp':'Elevator')+' on '+floorNames[activeFloor];
        }
        if(start&&target){
            route=routeBetween(start,target);
            const destinationLabel=target.id===destination.id?destination.name:(transferMode==='ramp'?'the Ramp on the Ground Floor':'the Elevator on the Ground Floor');
            if(drawRoute(route,startLabel,destinationLabel,target))return;
            directions.innerHTML='<li>A clear path to this destination could not be plotted. Please ask a staff member for directions.</li>';
            return;
        }
        directions.innerHTML='<li>'+(destination.floor>GROUND?'Select Ground Floor to view the route from the kiosk to the '+(transferMode==='ramp'?'ramp':'elevator')+'. Then choose '+floorNames[destination.floor]+' to follow the route to '+escapeHtml(destination.name)+'.':'This destination is on '+escapeHtml(floorNames[destination.floor])+'. Select that floor to see its route.')+'</li>';
    }
    function renderFloorTabs(){
        const tabs=document.getElementById('floor-tabs');
        tabs.innerHTML=Object.entries(floorNames).map(([floor,label])=>'<button type="button" class="floor-tab" data-floor="'+floor+'" aria-selected="'+(Number(floor)===activeFloor)+'">'+escapeHtml(label)+'</button>').join('');
        document.getElementById('active-floor-label').textContent=floorNames[activeFloor].toUpperCase();
        document.getElementById('start-legend-text').textContent=activeFloor===GROUND?'Kiosk':transferMode==='ramp'?'Ramp':'Elevator';
    }
    function renderList(){
        const term=(search.value||'').trim().toLowerCase();
        list.setAttribute('aria-label',term?'Search results across all floors':floorNames[activeFloor]+' destinations');
        const filtered=allPlaces.filter(place=>{
            const matches=(place.name+' '+place.category+' '+floorNames[place.floor]).toLowerCase().includes(term);
            return matches&&(term?true:place.floor===activeFloor);
        });
        document.getElementById('destination-count').textContent=term?filtered.length+' matches across floors':filtered.length+' places';
        clearSearch.hidden=!search.value;
        list.innerHTML=filtered.length?filtered.map(place=>'<button class="destination-option" type="button" role="option" aria-selected="'+(place.id===selectedId)+'" data-destination-id="'+place.id+'"><span class="destination-icon" aria-hidden="true">'+categoryIcon(place.category)+'</span><span class="destination-copy"><strong>'+escapeHtml(place.name)+'</strong><span>'+escapeHtml(floorNames[place.floor])+' · '+escapeHtml(place.category)+'</span></span></button>').join(''):'<div class="destination-empty">No rooms match that search. Try a shorter name or choose another floor.</div>';
    }
    function setFloor(floor){
        activeFloor=Number(floor);
        rooms=activeFloor===GROUND?groundRooms:upperRoomsForFloor(activeFloor);
        roomById=new Map(rooms.map(room=>[room.id,room]));
        resetMapView();
        renderFloorTabs();
        drawBase(activeFloor);
        renderList();
    }
    function chooseDestination(id){
        const place=allPlaceById.get(id);
        if(!place)return;
        selectedId=id;
        setFloor(place.floor>GROUND?GROUND:place.floor);
    }
    function clearRoute(){
        selectedId=null;
        document.getElementById('route-details').hidden=true;
        document.getElementById('interfloor-route').hidden=true;
        document.getElementById('route-empty').hidden=false;
        clearRouteLayer();
        renderList();
    }
    function setView(){
        viewport.classList.toggle('is-3d',is3d);
        viewport.classList.toggle('is-top',!is3d);
        const button=document.getElementById('map-view-toggle');
        button.textContent=is3d?'3D View':'Top-down view';
        button.setAttribute('aria-pressed',String(is3d));
    }
    function setZoom(next){
        zoom=Math.max(.78,Math.min(1.55,next));
        viewport.style.setProperty('--map-zoom',zoom.toFixed(2));
        document.getElementById('zoom-level').textContent=Math.round(zoom*100)+'%';
    }
    function resetMapView(){
        panX=0;panY=0;
        panLayer.style.setProperty('--pan-x','0px');panLayer.style.setProperty('--pan-y','0px');
        setZoom(1);
    }

    renderFloorTabs();
    setView();
    drawBase(GROUND);
    renderList();

    mapSvg.addEventListener('click',event=>{
        const room=event.target.closest('[data-room-id]');
        if(room)chooseDestination(room.dataset.roomId);
    });
    mapSvg.addEventListener('keydown',event=>{
        const room=event.target.closest('[data-room-id]');
        if(room&&(event.key==='Enter'||event.key===' ')){event.preventDefault();chooseDestination(room.dataset.roomId);}
    });
    document.getElementById('floor-tabs').addEventListener('click',event=>{
        const button=event.target.closest('[data-floor]');
        if(button)setFloor(button.dataset.floor);
    });
    list.addEventListener('click',event=>{
        const button=event.target.closest('[data-destination-id]');
        if(button)chooseDestination(button.dataset.destinationId);
    });
    search.addEventListener('input',renderList);
    search.addEventListener('keydown',event=>{
        if(event.key==='Enter'){
            const first=list.querySelector('[data-destination-id]');
            if(first)chooseDestination(first.dataset.destinationId);
        }
    });
    clearSearch.addEventListener('click',()=>{search.value='';renderList();search.focus();});
    document.getElementById('clear-route').addEventListener('click',clearRoute);
    document.getElementById('map-view-toggle').addEventListener('click',()=>{is3d=!is3d;setView();});
    document.getElementById('zoom-in').addEventListener('click',()=>setZoom(zoom+.12));
    document.getElementById('zoom-out').addEventListener('click',()=>setZoom(zoom-.12));
    document.getElementById('zoom-reset').addEventListener('click',resetMapView);
    document.getElementById('route-panel').addEventListener('click',event=>{
        const mode=event.target.closest('[data-transfer-mode]');
        if(mode){transferMode=mode.dataset.transferMode;renderFloorTabs();drawBase(activeFloor);renderList();return;}
        const routeFloor=event.target.closest('[data-show-floor]');
        if(routeFloor)setFloor(routeFloor.dataset.showFloor);
    });
    viewport.addEventListener('pointerdown',event=>{
        if(event.button!==0||event.target.closest('[data-room-id]'))return;
        panPointer={id:event.pointerId,x:event.clientX,y:event.clientY,startX:panX,startY:panY};
        viewport.classList.add('is-panning');
        viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener('pointermove',event=>{
        if(!panPointer||event.pointerId!==panPointer.id)return;
        panX=panPointer.startX+(event.clientX-panPointer.x);
        panY=panPointer.startY+(event.clientY-panPointer.y);
        panLayer.style.setProperty('--pan-x',panX+'px');
        panLayer.style.setProperty('--pan-y',panY+'px');
    });
    function endPan(event){
        if(!panPointer||event.pointerId!==panPointer.id)return;
        panPointer=null;viewport.classList.remove('is-panning');
    }
    viewport.addEventListener('pointerup',endPan);
    viewport.addEventListener('pointercancel',endPan);
}());
