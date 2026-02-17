const socket = new WebSocket('ws://localhost:3000');

socket.onopen = () => {
    console.log('Conectado ao servidor WebSocket');
};

socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    // Atualize o dashboard com os novos dados recebidos
};