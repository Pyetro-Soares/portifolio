import cardapio from "./src/cardapio.svg"
import site from "./src/site.svg"
import linkTree from "./src/link-tree.svg"

import "./Identificador.css"
function CardIdentificador(){
  return (
    <>
        <div id="cards">
            <div id="CardCardapio" className="cardInicial">
              <div className="explicacao">
                <h2>Cárdapio Digital</h2>
                <p>
                  Um cárdapio digital, onde fornece as informações do produto juntamente
                  com a imagem, facilita o acesso do cliente e ajuda a decidir mais
                  rápido
                </p>
              </div>
              <img src={cardapio} alt="" />
            </div>
            <div id="CardApresentacao" className="cardInicial">
              <div className="explicacao">
                <h2>Página da apresentação</h2>
                <p>
                  Chama atenção, explica, mostra seu posicionamento online, e chama
                  atenção pra um produto especifico seu
                </p>
              </div>
              <img src={site} alt="" />
            </div>
            <div id="LinkTree" className="cardInicial">
              <dib className="explicacao">
                <h2>Árvore de links</h2>
                <p>
                  Ajuda a organizar suas redes sociais e meios de comunicação com o
                  cliente, trás facilidade pro cliente achar você, e poupa o tempo dele
                </p>
              </dib>
              <img src={linkTree} alt="" />
            </div>
        </div>
    </>
  );
}
export default CardIdentificador;
