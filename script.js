function toggleSidebar() {
    var sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('open-menu');
}
    function enviarMensagemWhatsApp() {
        // Número de telefone no formato internacional (no exemplo, +55 63 9203-6652)
        var numeroTelefone = '5579981109633';

        // Mensagem opcional
        var mensagem = 'Olá, estou entrando em contato pelo site.';

        // Montar o link do WhatsApp
        var linkWhatsApp = 'https://api.whatsapp.com/send?phone=' + numeroTelefone;

        // Adicionar a mensagem se desejar
        if (mensagem) {
            linkWhatsApp += '&text=' + encodeURIComponent(mensagem);
        }

        // Redirecionar o usuário para o link do WhatsApp
        window.location.href = linkWhatsApp;
}
    function abrirPerfilInstagram() {
        // Nome de usuário do Instagram (no exemplo, "ambientalanjos")
        var usuarioInstagram = 'accchapeudecouro';

        // Montar o link do Instagram
        var linkInstagram = 'https://www.instagram.com/' + usuarioInstagram;

        // Redirecionar o usuário para o link do Instagram
        window.location.href = linkInstagram;
}
        // Função para alternar a visibilidade do texto
        function toggleVisibility() {
            var textoElement = document.querySelector('.texto2');
            textoElement.style.visibility = (textoElement.style.visibility === 'visible') ? 'hidden' : 'visible';
        }

        // Configurar um intervalo para chamar a função a cada 500 milissegundos (0,5 segundos)
        setInterval(toggleVisibility, 500);
        function mostrarPopup() {
            document.getElementById("meuPopup").style.display = "block";
          }
          
          function fecharPopup() {
            document.getElementById("meuPopup").style.display = "none";
          }
          
          // Fechar o pop-up se o usuário clicar fora dele
          window.onclick = function(event) {
            var popup = document.getElementById("meuPopup");
            if (event.target == popup) {
              popup.style.display = "none";
            }
          };


