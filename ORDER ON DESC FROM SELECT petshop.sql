USE petshop;

SELECT tutores.nome AS tutores,
produtos_adquiridos AS produtos,
FROM produtos JOIN tutores,
ON produtos_adquiridos JOIN tutores
ON produtos.email_tutor =usuario.email
ORDER BY preco_produto DESC;