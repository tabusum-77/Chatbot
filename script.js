async function sendMessage(){

    let input =
    document.getElementById("userInput").value;
    
    let chatbox =
    document.getElementById("chatbox");
    
    if(input === ""){
    
    return;
    
    }
    
    let userMessage =
    "<p><b>You:</b> " + input + "</p>";
    
    chatbox.innerHTML += userMessage;
    
    let botReply = "";
    
    input = input.toLowerCase();
    
    if(input.includes("hello")){
    
    botReply =
    "Hello! Welcome to our cloud chatbot.";
    
    }
    
    else if(input.includes("price")){
    
    botReply =
    "Our pricing starts from 999.";
    
    }
    
    else if(input.includes("contact")){
    
    botReply =
    "Contact us at support@gmail.com";
    
    }
    
    else if(input.includes("help")){
    
    botReply =
    "I am here to help you.";
    
    }
    
    else{
    
    botReply =
    "Sorry, I don't understand.";
    
    }
    
    let botMessage =
    "<p><b>Bot:</b> " + botReply + "</p>";
    
    chatbox.innerHTML += botMessage;
    
    await addDoc(collection(db, "chatMessages"), {
    
    message: input,
    reply: botReply,
    time: new Date()
    
    });
    
    document.getElementById("userInput").value = "";
    
    }