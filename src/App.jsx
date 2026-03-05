import { Button, Divider } from "antd";
import "./App.css";
import HeaderComp from "./components/HeaderComp";
import FooterComp from "./components/FooterComp";
import { LikeOutlined, LinkOutlined } from "@ant-design/icons";
import { experience, projects } from "./data/data";
import AsideComp from "./components/AsideComp";

function App() {
  return (
    <>
      <div className='main'>
        <HeaderComp />
        <div className='body-container'>
          <div className='left'>
            <section className='about'>
              <article>
                <h2>A propos de moi</h2>
                <p>
                  Je suis une personne sérieuse, curieuse et déterminée, toujours prête à
                      apprendre et à relever de nouveaux défis. J’ai à cœur de progresser chaque jour,
                      tant sur le plan personnel que professionnel. Dynamique et organisé, j’aime
                      travailler en équipe autant que de manière autonome, avec un sens des
                      responsabilités bien ancré.
                      <br /> 
                    Je m'intéresse particulièrement aux domaines du numérique, du service
                      client, de la gestion et des technologies, et je suis motivé à contribuer
                      activement à la réussite des projets auxquels je participe. Mon objectif est
                      d’intégrer un environnement stimulant, où je pourrai non seulement mettre en
                      pratique mes compétences, mais aussi continuer à évoluer et à me
                      perfectionner.
                </p>
              </article>
            </section>
            <section className='projects'>
              <h2>Mes recents projets</h2>
              <article>
                <img
                  className='featured-img'
                  src='https://media.geeksforgeeks.org/wp-content/cdn-uploads/20221123132725/Top-Software-Engineering-Projects-Ideas.png'
                  alt='slug'
                />
                <div className='project-info'>
                  <h3>Site web de gestion de medias sociaux</h3>
                  <p>
                    POSITION est une application sociale moderne conçue pour connecter les personnes dans un environnement sécurisé, structuré et fiable.
                    Avec un système d’authentification renforcé (nom complet, lieu et date de naissance, numéro de téléphone avec vérification OTP)<br />  <br />POSITION garantit des profils authentiques et limite les faux comptes. Chaque utilisateur peut créer et personnaliser son profil, avec un processus de vérification qui renforce la crédibilité et la confiance au sein de la communauté. <br /><br />
                    L’application permet d’envoyer et de recevoir des demandes d’amitié, de gérer facilement ses relations, de bloquer les personnes indésirables et de signaler tout comportement inapproprié. La sécurité et le respect sont au cœur de l’expérience utilisateur. <br /> <br />
                    POSITION, c’est bien plus qu’un réseau social : c’est une plateforme pensée pour créer des connexions sérieuses, sécurisées et durables.
                                      </p>
                  <div className='project-link'>
                    <Button className='btn' icon={<LikeOutlined />}>
                      Soutenir mon projet
                    </Button>
                  </div>
                </div>
              </article>
              <Divider style={{ backgroundColor: "#fff" }} />
              {projects.map((item, index) => {
                return (
                  <article className='article-item' key={index}>
                    <div className='left'>
                      <img src={item.image} alt='project-slug' />
                    </div>
                    <div className='right'>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <Button type='link' icon={<LinkOutlined />}>
                        En savoir plus
                      </Button>
                    </div>
                  </article>
                );
              })}
            </section>

            <section className='experiences'>
              <h2>Experience professionnelle</h2>
              {experience.map((item) => {
                return (
                  <article key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </section>
          </div>
          <AsideComp />
        </div>
        <FooterComp />
      </div>
    </>
  );
}

export default App;
