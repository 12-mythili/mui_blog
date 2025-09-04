
import 'bootstrap/dist/css/bootstrap.min.css';

import React from 'react'
import { Button,Form,Container} from 'react-bootstrap';

const Formsbootstrap = () => {
    return (
        <Container className='mt-4' style={{maxWidth:'500px'}}>
            <h3>Contact Form</h3>
            <Form>
            <Form.Group className='mb-3'>
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your Name"></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Phone</Form.Label>
                <Form.Control type="number" placeholder="Enter your Phone"></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="Enter your Email"></Form.Control>
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Address</Form.Label>
                <Form.Control as='textarea' rows={4} placeholder="Enter your Address"></Form.Control>
            </Form.Group>
            <Button type='submit' variant='primary'>Submit</Button>
            </Form>
        </Container>
)
}

export default Formsbootstrap
