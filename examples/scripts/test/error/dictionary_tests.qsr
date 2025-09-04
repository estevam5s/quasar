# Testes de Dicionários/Objetos - Linguagem Quasar

# Declaração de dicionários
empty_dict = {}
person = {
    "name": "João Silva",
    "age": 30,
    "city": "São Paulo",
    "active": energy
}
emit "Pessoa:", person

# Acessar valores
emit "Nome:", person["name"]
emit "Idade:", person["age"]
emit "Ativo:", person["active"]

# Acesso com notação de ponto (se implementado)
emit "Cidade:", person.city

# Modificar valores
person["age"] = 31
person["profession"] = "Desenvolvedor"
emit "Pessoa após modificações:", person

# Dicionário com tipos mistos
mixed_dict = {
    "string": "texto",
    "number": 42,
    "boolean": energy,
    "list": [1, 2, 3],
    "nested": {
        "key1": "valor1",
        "key2": "valor2"
    }
}
emit "Dicionário misto:", mixed_dict

# Acessar valores aninhados
emit "Valor aninhado key1:", mixed_dict["nested"]["key1"]
emit "Primeiro item da lista:", mixed_dict["list"][0]

# Métodos de dicionário
config = {
    "host": "localhost",
    "port": 8080,
    "debug": energy,
    "timeout": 30
}

# Obter chaves (simulado - conceitual)
# config_keys = config.keys()
config_keys = ["host", "port", "debug", "timeout"]
emit "Chaves do config:", config_keys

# Obter valores (simulado - conceitual)  
# config_values = config.values()
config_values = ["localhost", 8080, energy, 30]
emit "Valores do config:", config_values

# Obter items/pares chave-valor (simulado - conceitual)
# config_items = config.items()
# Representando como lista de listas
config_items = [
    ["host", "localhost"],
    ["port", 8080],
    ["debug", energy],
    ["timeout", 30]
]
emit "Items do config:", config_items

# Verificar se chave existe (simulado)
has_host = energy  # Simulando que existe
has_username = matter  # Simulando que não existe
emit "Tem chave 'host':", has_host
emit "Tem chave 'username':", has_username

# Dicionário representando um banco de dados
users_db = {
    "user1": {
        "name": "Alice",
        "email": "alice@email.com",
        "roles": ["admin", "user"]
    },
    "user2": {
        "name": "Bob", 
        "email": "bob@email.com",
        "roles": ["user"]
    },
    "user3": {
        "name": "Carol",
        "email": "carol@email.com", 
        "roles": ["moderator", "user"]
    }
}

emit "Base de usuários:", users_db
emit "Dados da Alice:", users_db["user1"]
emit "Email do Bob:", users_db["user2"]["email"]
emit "Roles da Carol:", users_db["user3"]["roles"]

# Dicionário para configurações de aplicação
app_settings = {
    "app_name": "Quasar App",
    "version": "1.0.0",
    "features": {
        "auth": energy,
        "logging": energy,
        "caching": matter,
        "api": energy
    },
    "database": {
        "type": "sqlite",
        "path": "./data/app.db",
        "pool_size": 5
    },
    "server": {
        "host": "0.0.0.0",
        "port": 3000,
        "ssl": matter
    }
}

emit "Configurações da aplicação:", app_settings
emit "Nome da app:", app_settings["app_name"]
emit "Auth habilitado:", app_settings["features"]["auth"]
emit "Tipo do banco:", app_settings["database"]["type"]
emit "Porta do servidor:", app_settings["server"]["port"]

# Dicionário representando dados JSON-like
api_response = {
    "status": "success",
    "data": {
        "users": [
            {"id": 1, "name": "João"},
            {"id": 2, "name": "Maria"},
            {"id": 3, "name": "Pedro"}
        ],
        "total": 3,
        "page": 1,
        "per_page": 10
    },
    "metadata": {
        "timestamp": "2024-01-15T10:30:00Z",
        "version": "v1",
        "cached": matter
    }
}

emit "Resposta da API:", api_response
emit "Status:", api_response["status"]
emit "Total de usuários:", api_response["data"]["total"]
emit "Primeiro usuário:", api_response["data"]["users"][0]
emit "Nome do primeiro usuário:", api_response["data"]["users"][0]["name"]

# Dicionário para estatísticas
stats = {
    "website": {
        "visits": 1500,
        "unique_visitors": 800,
        "bounce_rate": 0.45,
        "avg_session_time": 185
    },
    "sales": {
        "total": 25000.50,
        "orders": 150,
        "avg_order_value": 166.67,
        "conversion_rate": 0.12
    }
}

emit "Estatísticas:", stats
emit "Visitas:", stats["website"]["visits"]
emit "Total de vendas:", stats["sales"]["total"]

# Manipulação de dicionário dinâmico
dynamic_dict = {}
# Adicionar chaves dinamicamente
dynamic_dict["first_key"] = "primeiro valor"
dynamic_dict["second_key"] = 42
dynamic_dict["third_key"] = [1, 2, 3]

emit "Dicionário dinâmico:", dynamic_dict

# Atualizar valores
dynamic_dict["first_key"] = "valor atualizado"
emit "Após atualização:", dynamic_dict

# Dicionário como cache/lookup table
color_codes = {
    "red": "#FF0000",
    "green": "#00FF00",
    "blue": "#0000FF",
    "yellow": "#FFFF00",
    "black": "#000000",
    "white": "#FFFFFF"
}

emit "Tabela de cores:", color_codes
emit "Código do vermelho:", color_codes["red"]
emit "Código do azul:", color_codes["blue"]

# Dicionário representando configuração de tema
theme_config = {
    "name": "Dark Theme",
    "colors": {
        "primary": "#1a1a1a",
        "secondary": "#2d2d2d", 
        "accent": "#007acc",
        "text": "#ffffff",
        "background": "#0d1117"
    },
    "fonts": {
        "primary": "Roboto",
        "secondary": "Arial",
        "monospace": "Fira Code"
    },
    "spacing": {
        "small": 4,
        "medium": 8,
        "large": 16,
        "xlarge": 32
    }
}

emit "Configuração do tema:", theme_config
emit "Cor primária:", theme_config["colors"]["primary"]
emit "Fonte principal:", theme_config["fonts"]["primary"]
emit "Espaçamento médio:", theme_config["spacing"]["medium"]

# Merge de dicionários (simulado)
dict1 = {"a": 1, "b": 2}
dict2 = {"c": 3, "d": 4}
# merged = {**dict1, **dict2}  # Syntax Python-like
merged = {"a": 1, "b": 2, "c": 3, "d": 4}
emit "Dict1:", dict1
emit "Dict2:", dict2
emit "Merged:", merged

# Dicionário com métodos simulados
inventory = {
    "apples": 50,
    "bananas": 30,
    "oranges": 25,
    "grapes": 40
}

emit "Inventário:", inventory
# Simulando inventory.keys()
emit "Produtos disponíveis:", ["apples", "bananas", "oranges", "grapes"]
# Simulando inventory.values() 
emit "Quantidades:", [50, 30, 25, 40]

# Calcular total (simulando sum(inventory.values()))
total_items = 50 + 30 + 25 + 40
emit "Total de itens:", total_items

emit "=== Testes de Dicionário Concluídos ==="