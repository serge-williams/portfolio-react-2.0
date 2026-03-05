import { Button } from "antd";
import profile from "../assets/images/wills.jpeg";
import {
  FacebookOutlined,
  GithubOutlined,
  LinkedinOutlined,
  MessageOutlined,
  TwitterOutlined,
} from "@ant-design/icons";

const HeaderComp = () => {
  return (
    <header>
      <div className='left'>
  <img src={profile} alt='' />
  <div className='user-infos'>
    <h1>ABIA WILLIAM S.L.</h1>
    <h3>Developpeur web</h3>

    <div className='contacts'>

      <div className='contact-item'>
        <a 
          href="https://www.linkedin.com/in/serge-williams-2ab117369/" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <LinkedinOutlined />
        </a>
      </div>

      <div className='contact-item'>
        <a 
          href="https://twitter.com/tonprofil" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <TwitterOutlined />
        </a>
      </div>

      <div className='contact-item'>
        <a 
          href="https://github.com/serge-williams" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <GithubOutlined />
        </a>
      </div>

      <div className='contact-item'>
        <a 
          href="https://web.facebook.com/sergdluios.abiawilliam" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <FacebookOutlined />
        </a>
      </div>

    </div>
  </div>
</div>
      <div className='right'>
  <a 
    href="https://wa.me/237697442191"  
    target="_blank" 
    rel="noopener noreferrer"
  >
    <Button className='contact-btn' icon={<MessageOutlined />}>
      Contactez-moi sur WhatsApp
    </Button>
  </a>
</div>
    </header>
  );
};

export default HeaderComp;
