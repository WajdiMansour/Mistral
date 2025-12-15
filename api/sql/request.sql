SELECT * FROM cards;

SELECT * FROM cards WHERE tag = 1;

SELECT * FROM cards WHERE tag = toto;

-- Injection SQL si le tag recherché est :
-- ""; DROP TABLE cards;
SELECT * FROM cards WHERE tag = "";DROP TABLE cards;

SELECT * FROM users WHERE email = "couetrobin@gmail.com" AND WHERE password = "toto"

-- Injection SQL si le mot de passe entré est :
-- " OR 1=1;--
SELECT * FROM users WHERE email = "couetrobin@gmail.com" AND WHERE password = "" OR 1=1;--"

-- Requete préparée ou requete paramétrée :
SELECT * FROM users WHERE email = ? AND WHERE password = ?
[
    "couetrobin@gmail.com",
    'toto'
]

SELECT * FROM users WHERE email = :email AND WHERE password = :password

[
    'email' => "couetrobin@gmail.com",
    'password' => "toto"
]