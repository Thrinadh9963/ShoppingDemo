import { Facebook, Instagram, MailOutline, Phone, Room, Twitter } from "@material-ui/icons";
import styled from "styled-components"

const Container = styled.div`
    display: flex;
`;
const Left = styled.div`
    flex: 1;
    display: flex;
    flex-direction:column;
    padding: 20px;

`;
const Logo = styled.h1`
    

`;
const Desc = styled.p`
    margin: 20px 0px;

`;
const Socialcontainer = styled.div`
    display: flex;

`;
const SocialIcon = styled.div`
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: white;
    background-color: #${props=>props.color};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;
    cursor: pointer;
`;
const Center = styled.div`
    flex: 1;
    padding: 20px;


`;

const Title = styled.h3`
    margin-bottom:30px;


`
const List = styled.ul`
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;

`
const ListItem = styled.li`
    width: 50%;
    margin-bottom: 10px;
`

const Right = styled.div`
    flex: 1;
    padding: 20px;

`;

const ContactItem = styled.div`
    

`

const Footer = () => {
  return (
    <Container>
        <Left>
            <Logo>Thrinadh DEV.</Logo>
            <Desc>"Discover endless possibilities with our curated selection of the latest trends 
                and timeless classics. Shop confidently with our hassle-free returns and 
                secure payment options. Elevate your style effortlessly with our diverse range of products, 
                from fashion to electronics and everything in between. Experience convenience and quality service, 
                tailored to meet your every need. Your ultimate shopping destination awaits at [T_Rue M_ind_S.]."
            </Desc>
            <Socialcontainer>
                <SocialIcon color="3B5999">
                    <Facebook/>
                </SocialIcon>
                <SocialIcon color="E4405F">
                    <Instagram/>
                </SocialIcon>
                <SocialIcon color="55ACEE">
                    <Twitter/>
                </SocialIcon>
                
            </Socialcontainer>
        </Left>
        <Center>
            <Title>Usefull Links</Title>
            <List>
                <ListItem>Home</ListItem>
                <ListItem>Cart</ListItem>
                <ListItem>Men Fashion</ListItem>
                <ListItem>Women Fashion</ListItem>
                <ListItem>Accesories</ListItem>
                <ListItem>Account</ListItem>
                <ListItem>Orders</ListItem>
                <ListItem>Wishlist</ListItem>
                <ListItem>HELP</ListItem>
            </List>
        </Center>
        <Right>
            <Title>Contact</Title>
            <ContactItem>
                <Room/>SRM University , Guntur , AndhraPradesh , INDIA . 
            </ContactItem>
            <ContactItem>
                <Phone/> +91 996 ** ** 963
            </ContactItem>
            <ContactItem>
                <MailOutline/> thrinadhreddy_jonnala@srmap.edu.in 
            </ContactItem>

        </Right>
    </Container>
  )
}

export default Footer
