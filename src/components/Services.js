import React, { Component } from "react";
import { Row, Col, Container, Accordion } from 'react-bootstrap';
import Homebar from './Homebar';
import Slideshow from './Slideshow';
import Title from './Title';
import Description from './Description';
import teaching_rov_nh from './img/teaching_rov_nh.JPG';
import mathew_wiring_tupperware from './img/mathew_wiring_tupperware.jpg';
import mathew_on_computer from './img/mathew_on_computer.jpg';
import arduino_hippocamp from './img/arduino_hippocamp.jpg';
import laptop_heart_pond from './img/laptop_heart_pond.jpeg';
import Image from 'react-bootstrap/Image';

class Services extends Component {

    services = [
        {
            "header": "STEM Education",
            "body": "With years of experience teaching electronics, robotics, and programming, I consider it a privilege to enrich education spaces with hands-on engineering learning opportunities. I can provide classes in everything from safe electrical engineering to hands-on undersea robotics! Let's work together to customize a learning plan!",
            "img": teaching_rov_nh,
            "key": "0"
        },
        {
            "header": "Freelance Software Engineering",
            "body": "Specializing in high-level robotics and autonomy, my experience spans all along the techstack, from firmware to middleware. And having worked in maritime technology for almost a decade, my experience also spans nearly the entire depth of the ocean!",
            "img": arduino_hippocamp,
            "key": "1"
        },
        {
            "header": "ROV Piloting",
            "body": "Experienced in both large ROVs and my personal BlueROV2, I use marine robotic vehicles for exploration, education, research, and even infrastructure inspection. And as an engineer, I'm more than comfortable attaching custom sensors, manipulators, or other components that can help get the mission done!",
            "img": laptop_heart_pond,
            "key": "2"
        },
    ]

    render() {
        return (
            <Container>
                <br></br>
                <Title name="Services"/>
                <br></br>
                <Row>
                    <Accordion defaultActiveKey="0">
                        {
                        this.services.map(function(service){
                            return(
                                <Accordion.Item eventKey={service.key}>
                                    <Accordion.Header>{service.header}</Accordion.Header>
                                    <Accordion.Body>
                                        <Container>
                                            {service.body}
                                        </Container>
                                        <br></br>
                                        <Container style={{width:'100%', marginBottom:20, height:500, overflow:'hidden', backgroundPosition: 'center center', backgroundRepeat: 'no-repeat'}}>
                                            <Image src={service.img} style={{position: 'relative', margin: '-50% auto', verticalAlign:'middle', height:'auto', width: '100%'}} />
                                        </Container>
                                    </Accordion.Body>
                                </Accordion.Item>
                            )
                        })
                        }
                    </Accordion>
                </Row>
            </Container>
        )
    }
} 

export default Services;