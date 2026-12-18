USE Loja;

CREATE TABLE usuario(
	ID INT primary key auto_increment,
    nome varchar(100) not null,
    email varchar (150) not null unique,
    senha varchar(50) not null,
    data_cadastro timestamp default current_timestamp
);