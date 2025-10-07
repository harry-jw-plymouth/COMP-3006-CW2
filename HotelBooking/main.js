class Search{
    constructor(Start,End,Adults,Children,Rooms){
        this.Adults=Adults;
        this.Start=Start;
        this.End=End;
        this.Children=Children;
        this.Rooms=Rooms;
    }
     DisplaySearch() {
        console.log("ADULTS:"+this.Adults);
        console.log("CHILDREN:"+this.Children);
        console.log("START:"+this.Start);
        console.log("END:"+this.End);
        console.log("ROOMS:"+this.Rooms);
    }
}

function OnLoad(){
    console.log("Loading");
    document.getElementById("Adults").setAttribute('value',1);
    document.getElementById("Rooms").setAttribute('value',1);
    document.getElementById("Children").setAttribute('value',0);

    //ai code start
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const dd = String(today.getDate()).padStart(2, '0');

    const formattedDate = `${yyyy}-${mm}-${dd}`; // Format for input[type="date"]
    document.getElementById('StartDate').value = formattedDate;
    
    const Tommorow=new Date();
    Tommorow.setDate(today.getDate()+1);


    const yyyy2 = Tommorow.getFullYear();
    const mm2 = String(Tommorow.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const dd2 = String(Tommorow.getDate()).padStart(2, '0');

    const formattedDate2 = `${yyyy2}-${mm2}-${dd2}`;
    document.getElementById('EndDate').value = formattedDate2;

    
    //ai code end


}

function OnSubmitClicked(){
    console.log("Button clicked");
    var Start=document.getElementById("StartDate").value;
    var End=document.getElementById("EndDate").value;
    var Adults=document.getElementById("Adults").value;
    var Children=document.getElementById("Children").value;
    if(!Children){
        let Children=0
    }
    var Rooms=document.getElementById("Rooms").value;
    var search=new Search(Start,End,Adults,Children,Rooms);
    GetIfInputsValid(search);
    search.DisplaySearch();



}

function GetIfInputsValid(search){
    if(search.Adults==0||!search.Adults){
        console.log("NO INPUT FOUND FOR ADULTS");
    }
    if(!search.Children){
        console.log("NO INPUT FOUND FOR CHILDREN");
    }
    if(search.End<search.Start||search.End==search.Start){
        console.log("End date not after start date");
    }
    if(search.Rooms<1){
        console.log("Not enough rooms");
    }
    
    
    

    return true;
}