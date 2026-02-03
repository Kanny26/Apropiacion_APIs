//Parte 1: Solicitudes de consulta (GET)

const listaCompleta = async () => {
    const data = await fetch(`http://localhost:3000/users`,{
        method: 'GET',
        headers: {
                'Content-Type': 'application/json',
            },
        });
    const jsonData = await data.json()
    console.log(jsonData)
}

// listaCompleta()

const usuarioEspecifico = async (id) => {
    const data2 = await fetch(`http://localhost:3000/users/${id}`);
    const jsonData = await data2.json()
    console.log(jsonData)
}

// usuarioEspecifico(5)


const publicacionesUsuario = async (id) => {
    const data3 = await fetch(`http://localhost:3000/posts/${id}`);
    const jsonData = await data3.json()
    console.log(jsonData)
}

// publicacionesUsuario(5)


// Parte 2: Creación de información (POST)

const nuevaPublicacion = async () => {
    const data4 = await fetch(`http://localhost:3000/posts/`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            title: "Uso de post ",
            content: "Contenido de la nueva publicación usando el metodo post",
            userId : 5,
        })
    });
    const jsonData = await data4.json();
    console.log(jsonData);
}

// nuevaPublicacion(5);

const nuevoComentario = async () => {
    const data5 = await fetch(`http://localhost:3000/comments/`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            postId: 5,
            name: "Comentario con POST",
            body: "Comentario nuevo con metodo post",
        })
    });
    const jsonData = await data5.json();
    console.log(jsonData);
}

// nuevoComentario(5);


// Parte 3: Actualización de información (PUT y PATCH)


const actualizarPublicacion = async (id) => {
    const data6 = await fetch(`http://localhost:3000/posts/${id}`,{
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "userId": 5,
            "title": "Actualizacion de la publicacion",
            "body": "Actualización usando el metodo PUT",
        })
    });
    const jsonData = await data6.json();
    console.log(jsonData);
}

// actualizarPublicacion(5);

const modificarCampo = async (id) => {
    const data7 = await fetch(`http://localhost:3000/posts/${id}`,{
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "title": "Actualizacion de un campo en especifico",
        })
    });
    const jsonData = await data7.json();
    console.log(jsonData);
}

// modificarCampo(5);


// Parte 4: Eliminación de información (DELETE)

const eliminarPublicacion = async (id) => {
    const data8 = await fetch(`http://localhost:3000/posts/${id}`,{
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "title": "Uso de post ",
            "content": "Contenido de la nueva publicación usando el metodo post",
            "userId": 5
        })
    });
    const jsonData = await data8.json();
    console.log(jsonData);
}

// eliminarPublicacion(3365)


// Parte 5: Análisis y verificación de respuestas

const verificarEliminado = async (id) => {
    const data9 = await fetch(`http://localhost:3000/posts/${id}`,{
        method: 'GET',
        headers: {
                'Content-Type': 'application/json',
            },
        });
    const jsonData = await data9.json()
    console.log(jsonData)
}

// verificarEliminado(3365)


const solicitudGeneral = async () => {
    const dataUsers = await fetch(`http://localhost:3000/users`);
    const dataPosts= await fetch(`http://localhost:3000/posts`);
    const dataComments= await fetch(`http://localhost:3000/comments`);

    
    const Users = await dataUsers.json()
    const Posts = await dataPosts.json()
    const Comments = await dataComments.json()
    // console.log(Users, Posts, Comments) 

    const alldata = {Users, Posts, Comments};
    JSON.stringify(alldata);
    console.log(alldata);

}
solicitudGeneral();