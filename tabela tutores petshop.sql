USE petshop;

create table tutores(
ID INT primary key auto_increment,
NOME VARCHAR(100) NOT NULL,
EMAIL VARCHAR (150) NOT NULL UNIQUE,
SENHA VARCHAR(500) NOT NULL

);
