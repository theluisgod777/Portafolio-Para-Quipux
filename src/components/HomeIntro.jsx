import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"
<Section id="sobre-mi"> … </Section>

const IntroSection = styled(Section)`
  background: linear-gradient(135deg, #ffffffff, #faf9f9ff);
  border: 2px solid #000000ff;
  border-radius: 20px;
  color: white;
  text-align: center;
  min-height: 40vh;
  display: flex;
  align-items: center;
  flex-direction: column;
  margin-top: 45px;
  margin-left: 2px;
  margin-right: 2px;
`

const Title = styled.h1`
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: bold;
`

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
`

const Introduction = styled.p`
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto 2rem auto;
  line-height: 1.6;
`

const AsciiBox = styled.pre`
  border: 3px solid #000000ff;
  padding: 10px;
  border-radius: 20px;
  background: #000000ff;
  color: rgba(255, 255, 255, 1);
  font-size: 12px;
  font-family: monospace;
  white-space: pre;
  text-align: left;
  overflow-x: auto; /* Para scroll horizontal si es muy ancho */
`

const HomeIntro = () => {
  return (
    
    <IntroSection id="sobre-mi">   {}
      <Container>
        <Title>☆Mi Portafolio★</Title>
        <Subtitle>⛧Desarrollador y Productor Musical⛧</Subtitle>
        <Introduction>
          ✪ Soy una persona que le gusta mucho la tecnología y aprender cosas nuevas y particulares,
            Me llamo Luis Valencia y uno de mis principales deseos es alcanzar todas mis metas 
        </Introduction>

        <AsciiBox>
{`⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠒⠒⣀⠀⠄⠠⣀⠐⢠⡱⠀⠀⡐⠀⡐⢠⠀⡄⠠⠀⡄⠠⠐⠒⠂⠠⠤⠀⣀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⣀⣠⣞⡻⡄⠀⣐⠨⠐⣙⡶⣢⡍⠀⢂⠡⠘⠠⢡⣾⢻⡿⡍⠊⡐⠠⠈⠌⠁⡈⢂⠃⡐⠠⢁⠂⡐⠁⠆⠠⢁⢨⣷⣄⡡⠐⠠⠄⢂⠌⡈⠂⠀⣀⠀⠐⢂⠄⡀⠀⠀⠀⠀
⠀⠀⠯⣳⢎⡷⡇⡄⡀⠆⠡⢈⢳⡱⢾⡀⠌⠠⢁⠂⢸⣿⢠⣿⠇⡔⡀⡡⠜⣒⠈⢭⡥⠀⠀⠀⠬⠅⢒⠡⢌⡐⠠⣸⣿⠃⣿⠗⢔⠈⠄⢂⠐⣠⠊⢀⠈⡁⠂⠌⡀⠍⠒⠤⡀
⠀⠀⠀⠄⣘⡘⢠⠃⠠⠘⠠⢸⠸⣛⣿⠀⣀⣣⠼⠛⠛⠛⢠⣿⡇⡀⢄⠇⠀⠀⠀⠀⠀⠛⠀⠀⠀⠀⠀⠀⠀⡀⢇⢻⣿⢤⠿⢀⢘⣀⠘⠠⢛⡀⠻⡘⢤⢄⠃⡤⢤⠄⢃⠄⡀
⠐⡈⠐⣤⠴⢀⠠⢀⠑⣈⠔⠢⢐⣿⠃⠀⠔⠁⠀⠀⠠⠄⡈⣿⣿⠘⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⢿⣿⠂⡀⠀⠁⢄⢀⣀⠀⡘⣂⠈⠲⡄⠋⢘⠰⠓⡀⠂⠄
⠁⠄⡁⠠⣈⠅⠆⢂⢉⡄⡠⢤⢾⡑⢶⡘⣖⢢⡤⣤⣔⡠⣩⠏⠀⠀⠀⠀⢠⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢱⡀⠀⠀⢹⠠⠙⠐⠈⠁⡀⠀⠀⠀⠀⠈⠁⠋⠀⠀⠈⠁⡒⠁⠂
⢈⠴⠐⣉⢤⠲⣍⡟⢦⡓⡝⣎⠶⣭⢳⠽⣬⢇⡳⠵⣎⣽⣖⡤⣤⣤⣤⠤⢿⠀⠀⠀⠀⠀⡀⠀⣦⠀⠀⠀⠀⣷⠀⠂⢁⠀⠀⢀⡤⠊⠀⠀⠀⠀⠐⡀⠀⠀⠀⠀⢄⠀⠀⢱⣾
⣤⣴⡽⣘⣎⣷⣋⢞⡥⣛⣼⣏⣻⢴⢫⡝⣮⢫⣝⡻⣜⢶⣫⢿⣧⠀⠀⢸⢾⡄⠀⠐⠈⠀⠀⠀⡿⣧⠀⠁⠔⣁⡠⠊⠁⢀⠔⡱⠀⠀⠀⠀⡄⠀⠀⠄⠀⠀⠀⠀⠀⢂⣴⣿⠿
⡿⣿⣷⣽⡾⢳⣜⣣⠞⣵⡳⣎⣽⣎⢧⡻⣜⢯⣿⣷⡹⣎⢷⣫⣞⣧⢠⡣⠊⡇⠀⡄⠀⠀⠀⢱⡇⠙⠆⡌⣾⠃⠀⠀⢠⣢⠶⠁⠀⠀⠀⠀⣇⠀⠀⢸⡀⠀⠀⠀⠀⠸⣿⡟⠀
⡽⣝⣿⣿⣱⢳⠮⣵⢫⡟⣵⢫⣞⣮⢷⡹⣞⡷⢾⡍⠻⢝⣮⢗⣿⣽⠏⠀⢀⠴⠊⡇⠀⠀⠀⠬⠐⠄⢸⠺⡍⠀⠀⣠⠧⠂⠱⠀⡀⠀⠀⠀⡯⠀⠀⠘⡇⠀⠀⠀⠀⠀⡟⠄⠀
⣽⣾⣻⣟⡼⣫⡝⣮⢳⣟⢧⡻⣜⣿⣎⢷⡹⢾⣏⣏⠉⠈⠻⣞⣿⣿⠀⠀⠀⠀⠑⣳⡀⠀⠀⠆⠀⠀⠀⠉⠏⠀⠰⢅⠀⠀⠇⢠⡄⠀⠀⠀⣷⢃⠀⠀⢻⠀⠀⠀⠀⠀⢸⣿⡀
⣟⣳⣽⣯⢞⡵⣫⢷⣻⣯⣳⢟⣽⡐⢻⣌⠳⢭⡗⡿⠀⠀⠀⢱⣿⡟⣦⣤⠤⣀⣀⠈⠊⠤⡜⢀⣀⣠⠤⣤⣶⠀⡅⠀⠑⢄⠰⢸⡆⠀⠀⢰⠇⠈⢂⠀⡼⠀⠀⠀⠀⠀⢸⣿⣇
⣿⣿⢿⣿⣺⡝⣧⡟⣾⣿⢥⢫⠟⠀⠀⠹⡘⡼⢋⠃⢀⣂⣀⣀⣿⡇⠀⠀⠉⠉⠉⠀⠀⠀⠀⠀⠉⠉⠁⠀⢀⢱⠌⢻⣶⣄⣹⢸⠧⠀⠠⡜⠐⠀⠀⠣⣹⡀⠀⠀⠀⡀⣼⣿⣻
⡿⣿⣻⣿⣷⢻⡼⣿⣙⣿⣬⠏⠀⠀⣐⣤⡘⢁⠎⠀⠘⠛⠉⢉⡿⢆⠀⠀⠀⠀⠀⠀⠀⠀⠠⠀⠀⠀⠀⠀⠀⠎⣀⠸⣿⠃⠉⠹⡇⠐⠶⢧⣶⣴⣶⠶⢼⠁⠀⠀⢠⠁⣾⢷⡟
⣷⣾⣿⣿⣿⣳⣝⣻⣦⢻⠁⢠⣴⠿⠛⠉⠀⠀⠀⠀⠀⠀⠘⠙⠁⢸⠀⠀⠀⠀⠀⠠⠟⡛⠿⠀⠀⠀⠀⠀⠸⡁⠤⠁⠀⠀⠀⠀⠀⠀⠀⠰⣿⡿⠃⠀⡘⠀⠀⢠⠃⢠⣿⣿⠃
⣿⣿⢻⣽⣯⡗⣾⢱⣿⡜⣥⠈⠀⠀⡅⠀⠀⢠⣤⣶⣿⠃⠀⠀⠀⣼⠁⠀⡄⠀⣤⠀⠀⠀⠀⣤⠀⠀⠀⠐⠁⣧⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⢰⠁⠀⣴⠁⠀⣾⣿⡟⠀
⣿⣭⣿⣿⣿⣿⢼⣳⣛⣷⣥⠛⡄⡂⠁⠀⠀⠙⢁⡆⡜⠀⠀⢀⠴⣏⢦⠤⣠⢊⠹⣄⠈⢀⠀⡵⢋⠓⣤⢤⡼⢾⠓⣄⠀⠀⠀⣼⠆⠀⠀⠀⠀⠀⠠⠂⡠⠞⠀⢀⡾⠛⣩⠃⢸
⣿⣻⣳⣟⣿⣿⣿⣲⢯⡽⢧⣍⡁⠁⠀⠀⠀⠀⣀⣀⢤⠔⠀⠀⠐⡊⡗⠣⢽⢆⢣⠌⣣⣤⡛⡌⣡⢺⣇⠽⣻⢸⢥⡇⠈⢲⠤⣀⣈⠀⠀⠀⠠⠐⡢⠏⠁⢀⣴⣿⡠⢋⡃⠀⠀
⡿⣭⣷⣿⣿⣿⣿⣿⡷⢿⣝⣻⣻⣿⠛⠁⠉⠛⢿⡆⢻⠀⠀⠀⠀⠰⡇⠀⠀⡂⢀⡼⠛⠈⠙⢁⠀⠹⠀⠀⠻⠁⢂⢃⠀⢸⢚⡴⢊⣧⡼⠟⠉⠀⠁⡀⢔⣿⣯⢟⡷⡴⢠⠀⠀
⠛⠿⠿⠿⢛⣿⡏⣑⠢⣅⠻⣿⡟⠍⠁⠀⠀⠀⠀⠉⢻⡀⠀⠀⠀⠀⡇⠀⠀⠀⠋⢑⠀⠀⢠⠏⠐⠁⠀⠀⠀⠀⠀⠙⠀⣼⠪⡜⡽⠃⠐⠒⠐⠂⠀⠀⠀⣶⣿⢏⣰⠇⠇⠀⠀
⠀⠀⠀⠀⡼⢻⣽⠤⡓⢤⢻⣿⢺⠀⠀⠀⠀⠀⠀⠀⠀⠉⠄⡀⠀⠀⡇⠀⠀⠀⠀⠀⠉⢹⢻⡀⠀⠀⠀⠀⡄⠀⠀⠀⠀⢧⠓⠉⠀⠀⠀⠀⠀⠀⠀⠀⢀⠟⣇⠲⣸⠘⠀⠀⠀
⠀⠀⢀⠾⡷⠻⢋⠖⡩⠖⡨⣿⡅⠢⠄⡀⠀⠀⠀⠀⠀⠀⠀⠈⠂⢄⢀⠀⠀⠀⠀⡙⠀⠀⠈⣧⠀⠀⠀⠀⠁⠀⠀⡀⠘⠁⠀⠀⠀⠀⠀⠀⠀⠀⣀⠀⡪⢰⠃⢇⢿⠀⠀⠀⠀`}
        </AsciiBox>
      </Container>
    </IntroSection>
  )
}

export default HomeIntro
