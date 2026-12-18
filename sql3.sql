USE Loja;
CREATE TABLE produtos(
ID_produto INT AUTO_INCREMENT PRIMARY KEY,
nome_produto VARCHAR(100) NOT NULL,
preco_produto DECIMAL(2) not null,
descricao TEXT,
email_comprador VARCHAR(150) not null,
foreign key (email_comprador) references usuario(email) 

);
