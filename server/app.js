const http = require("http");

const WebSocketServer = require("websocket").server;

const httpServer = http.createServer((req, res) => {
    res.writeHead(200, {
        // CORS handling
        "access-control-allow-origin": "*"
    })

    res.end("I don't want your HTTP rubbish! Give me Websockets!")
})

httpServer.listen(8080, () => {
    console.log("The http server is listening on port 8080.");
})

let websocket = new WebSocketServer({
    httpServer: httpServer,
    autoAcceptConnections: false
});

function isOriginAllowed(origin) {
    return true;
}

websocket.on("request", (req) => {
    if (!isOriginAllowed(req.origin)) {
        req.reject(403, "Sorry, you are not allowed here!");
        console.log("Client's request rejected from origin: " + req.origin);
    }

    // establish ws connection
    // insert this connection into an object
    let connection = req.accept();
    connection.send("Connection Established!");
    console.log("Connection established and accepted.");

    connection.on("message", (data) => {
        setTimeout(() => {
            connection.send(`Thanks for your message saying: ${data.utf8Data}, but I don't want to talk to you... bye bye!`)
        }, 1000);
        
        setTimeout(() => {
            connection.close(1001, 'server shut you down')
        }, 5000);
    });

    connection.on("close", (reasonCode, description) => {
        console.log(`Peer connection ${connection.remoteAddress} disconnected. The reason is: ${description} and the closure code is: ${reasonCode}`);

    });
})