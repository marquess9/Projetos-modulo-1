USE petshop;
CREATE TABLE produtos_adquiridos(
	ID INT primary key auto_increment,
	nome_produto VARCHAR (100) NOT NULL,
	preco_produto DECIMAL (10, 2) NOT NULL,
	tutor_email VARCHAR(150) NOT NULL,
	foreign key (tutor_email) references tutores(email)
);
