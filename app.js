const mongodb = require("mongodb")

const MongoClient = mongodb.MongoClient
const Url = "mongodb://127.0.0.1:27017"
const dbname = "task-4"

MongoClient.connect(Url , (error , data)=>{
    if(error){
        return console.log("Error Has Occured")
    }
      console.log("All Perfect");

    const db = data.db(dbname)

    db.collection('users').insertOne({
    name : "mayar" ,
    age :21
},(error,data)=>{
    if(error){
        console.log("unable to insert data");
    }
    console.log(data.insertedId);

}
)

db.collection('users').insertOne({
    name : "asmaa" ,
    age :22
},(error,data)=>{
    if(error){
        console.log("unable to insert data");
    }
    console.log(data.insertedId);

}
)


////////////////////////////////////////////

db.collection('users').insertMany(
    [{
        name : "rahma" ,
        age : 27
    },

    {
        name : "aya" ,
        age : 27
    },

    {
        name : "sara" ,
        age : 27
    },

    {
        name : "reem" ,
        age : 27
    },

    {
        name : "lamis" , 
        age : 27
    },

    {
        name : "logy" ,
        age : 18
    },
    {
        name : "mohammed" ,
        age : 31
    },

    {
        name : "islam",
        age : 31
    },

    {
        name : "selim" ,
        age : 25
    },
    {
        name : "elias" ,
        age : 19
    },
],(error,data)=>{
    if(error){
        console.log("unable to insert data");
    }
    Console.log(data.insertedCount);
})

////////////////////////////////////////////////////
db.collection('users').find({age : 27}).toArray((error,users)=>{
    if(error){
        return console.log('error has occured');
    }
    console.log(users);
})

/////////////////////////////////////////////

db.collection('users').find({age : 27}).limit(3).toArray((error,users)=>{
    if(error){
        return console.log('error has occured');
    }
    console.log(users);
})

//////////////////////////////////////////////////

db.collection('users').updateOne({_id:mongodb.ObjectId("689c948f334a8179e5f8326e")},{
    $set : { name : "dalia"} , 
    $inc : { age : 1}
})
.then((data1)=>{console.log(data1.modifiedcount)})
.catch((error)=>{console.log(error)})

db.collection('users').updateOne({_id:mongodb.ObjectId("689c948f334a8179e5f8326f")},{
    $set : { name : "esraa"} , 
    $inc : { age : 1}
})
.then((data1)=>{console.log(data1.modifiedcount)})
.catch((error)=>{console.log(error)})

db.collection('users').updateOne({_id:mongodb.ObjectId("689c948f334a8179e5f83270")},{
    $set : { name : "haneen"} , 
    $inc : { age : 1}
})
.then((data1)=>{console.log(data1.modifiedcount)})
.catch((error)=>{console.log(error)})

db.collection('users').updateOne({_id:mongodb.ObjectId("689c948f334a8179e5f83271")},{
    $set : { name : "rana"} , 
    $inc : { age : 1}
})
.then((data1)=>{console.log(data1.modifiedcount)})
.catch((error)=>{console.log(error)})



//////////////////////////////////////////////////

db.collection('users').updateMany({} , {
    $inc : {age : 10}
})
.then((data1)=>{console.log(data1.modifiedcount)})
.catch((error)=>{console.log(error)})
 

//////////////////////////////////////////


db.collection('users').deleteMany({ age : 41 })
.then((data1)=>{console.log(data1.deletecount)})
.catch((error)=>{console.log(error)})


})



