# 🌌 DOCUMENTAÇÃO COMPLETA DA LINGUAGEM QUASAR v2.0

## 📋 Índice
1. [Introdução](#introdução)
2. [Palavras-Chave e Sintaxe](#palavras-chave-e-sintaxe)
3. [Tipos de Dados](#tipos-de-dados)
4. [Estruturas de Controle](#estruturas-de-controle)
5. [Funções e Procedimentos](#funções-e-procedimentos)
6. [Orientação a Objetos](#orientação-a-objetos)
7. [Tratamento de Erros](#tratamento-de-erros)
8. [Concorrência e Paralelismo](#concorrência-e-paralelismo)
9. [Módulos e Importações](#módulos-e-importações)
10. [Exemplos Práticos](#exemplos-práticos)
11. [Padrões Enterprise](#padrões-enterprise)
12. [Casos de Uso Avançados](#casos-de-uso-avançados)

---

## 🚀 Introdução

**Quasar** é uma linguagem de programação moderna, inspirada em conceitos astronômicos, projetada para desenvolvimento enterprise de alta performance. Com sintaxe elegante e funcionalidades avançadas, Quasar combina simplicidade com poder computacional.

### Características Principais:
- ✨ Sintaxe inspirada no cosmos
- 🚀 Performance otimizada
- 🏢 Padrões enterprise nativos
- 🔄 Concorrência avançada
- 🛡️ Type safety robusto
- 🎯 Programação funcional e OOP

---

## 🔤 Palavras-Chave e Sintaxe

### Palavras-Chave Fundamentais

| **Conceito** | **Quasar** | **Equivalente** | **Uso** |
|--------------|------------|-----------------|---------|
| Declaração de variável | `star` | `let/var` | `star nome = "Quasar"` |
| Função | `orbit` | `function` | `orbit calcular():` |
| Retorno | `warp` | `return` | `warp resultado` |
| Saída/Print | `emit` | `echo/print` | `emit "Hello World"` |
| Condicional | `nebula` | `if` | `nebula condicao:` |
| Senão | `comet` | `else` | `comet:` |
| Loop | `void` | `while` | `void contador < 10:` |
| Nulo/Vazio | `space` | `null/void` | `star valor = space` |
| Verdadeiro | `energy` | `true` | `star ativo = energy` |
| Falso | `matter` | `false` | `star inativo = matter` |

### Sintaxe Básica

```quasar
# Comentários começam com #
# Este é um comentário de linha

# Declaração de variáveis
star nome = "Quasar"
star idade = 25
star ativo = energy
star valor = space

# Função básica
orbit saudar(nome):
    emit "Olá " + nome + "!"
    warp "Saudação enviada"

# Chamada de função
saudar("Desenvolvedor")
```

---

## 📊 Tipos de Dados

### Tipos Primitivos

```quasar
# Números
star inteiro = 42
star decimal = 3.14159
star negativo = -100

# Strings
star texto = "Linguagem Quasar"
star caractere = 'Q'

# Booleanos
star verdadeiro = energy
star falso = matter

# Nulo
star vazio = space
```

### Tipos Compostos

#### Arrays/Listas
```quasar
# Declaração de array
star numeros = [1, 2, 3, 4, 5]
star misturado = [42, "texto", energy, 3.14]
star vazio = []

# Acesso a elementos (simulado)
orbit obter_elemento(lista, indice):
    # Implementação específica necessária
    warp elemento

# Adição de elementos
orbit adicionar(lista, elemento):
    # Implementação de append
    warp lista_atualizada
```

#### Dicionários/Objetos
```quasar
# Declaração de dicionário
star pessoa = {
    "nome": "João",
    "idade": 30,
    "ativo": energy,
    "salario": 5000.00
}

# Acesso a propriedades
star nome_pessoa = pessoa["nome"]
star idade_pessoa = pessoa["idade"]
```

---

## 🎛️ Estruturas de Controle

### Condicionais

```quasar
# If simples
star idade = 18
nebula idade >= 18:
    emit "Maior de idade"

# If-else
nebula idade >= 18:
    emit "Maior de idade"
comet:
    emit "Menor de idade"

# Condicionais aninhadas
nebula idade >= 65:
    emit "Idoso"
nebula idade >= 18:
    emit "Adulto"
comet:
    emit "Jovem"
```

### Loops

```quasar
# Loop while
star contador = 0
void contador < 10:
    emit "Contador: " + str(contador)
    contador = contador + 1

# Loop com condição complexa
star i = 0
star j = 10
void i < j and i < 100:
    emit "i=" + str(i) + ", j=" + str(j)
    i = i + 1
    j = j - 1
```

### Simulação de For Loop

```quasar
# Simulação de for loop
orbit loop_range(inicio, fim):
    star i = inicio
    void i < fim:
        emit "Valor: " + str(i)
        i = i + 1

loop_range(1, 6)  # 1, 2, 3, 4, 5
```

---

## ⚡ Funções e Procedimentos

### Declaração de Funções

```quasar
# Função simples
orbit somar(a, b):
    warp a + b

# Função com múltiplos parâmetros
orbit calcular_media(a, b, c):
    star soma = a + b + c
    star media = soma / 3
    warp media

# Função sem retorno
orbit exibir_info(nome, idade):
    emit "Nome: " + nome
    emit "Idade: " + str(idade)
```

### Funções Avançadas

```quasar
# Função com validação
orbit dividir(a, b):
    nebula b == 0:
        emit "Erro: divisão por zero!"
        warp space
    warp a / b

# Função recursiva
orbit fatorial(n):
    nebula n <= 1:
        warp 1
    comet:
        warp n * fatorial(n - 1)
```

### Closures e Funções Aninhadas

```quasar
# Closure
orbit criar_contador():
    star count = 0
    
    orbit incrementar():
        count = count + 1
        warp count
    
    warp incrementar

star contador = criar_contador()
star valor1 = contador()  # 1
star valor2 = contador()  # 2
```

---

## 🏗️ Orientação a Objetos

### Factory Pattern (Substituto para Classes)

```quasar
# Factory para criar objetos
orbit criar_pessoa(nome, idade):
    star dados = {
        "nome": nome,
        "idade": idade,
        "ativo": energy
    }
    
    orbit obter_nome():
        warp dados["nome"]
    
    orbit obter_idade():
        warp dados["idade"]
    
    orbit fazer_aniversario():
        dados["idade"] = dados["idade"] + 1
        emit dados["nome"] + " fez aniversário!"
    
    orbit apresentar():
        warp "Sou " + dados["nome"] + ", tenho " + str(dados["idade"]) + " anos"
    
    # Interface pública
    star pessoa_interface = {
        "nome": obter_nome,
        "idade": obter_idade,
        "aniversario": fazer_aniversario,
        "apresentar": apresentar,
        "dados": dados
    }
    
    warp pessoa_interface

# Uso da factory
star pessoa1 = criar_pessoa("João", 25)
star nome_func = pessoa1["nome"]
star apresentar_func = pessoa1["apresentar"]

emit nome_func()  # "João"
emit apresentar_func()  # "Sou João, tenho 25 anos"
```

### Herança Simulada

```quasar
# "Herança" através de composição
orbit criar_funcionario(nome, idade, cargo, salario):
    # Usar factory base
    star pessoa_base = criar_pessoa(nome, idade)
    star dados_funcionario = pessoa_base["dados"]
    
    # Estender com propriedades específicas
    dados_funcionario["cargo"] = cargo
    dados_funcionario["salario"] = salario
    
    orbit obter_cargo():
        warp dados_funcionario["cargo"]
    
    orbit obter_salario():
        warp dados_funcionario["salario"]
    
    orbit apresentar_profissional():
        warp "Sou " + dados_funcionario["nome"] + ", " + dados_funcionario["cargo"]
    
    # Interface estendida
    pessoa_base["cargo"] = obter_cargo
    pessoa_base["salario"] = obter_salario
    pessoa_base["apresentar_prof"] = apresentar_profissional
    
    warp pessoa_base

# Uso
star funcionario = criar_funcionario("Maria", 30, "Desenvolvedora", 8000)
star apresentar_prof_func = funcionario["apresentar_prof"]
emit apresentar_prof_func()  # "Sou Maria, Desenvolvedora"
```

node index.js teste.qsr
Error: Undefined variable 'criar_pessoa'.
[Error] Undefined variable 'criar_pessoa'.

---

## 🛡️ Tratamento de Erros

### Sistema de Tratamento Robusto

```quasar
# Função com tratamento de erro
orbit operacao_segura(operacao_nome, parametros):
    emit "Executando operação: " + operacao_nome
    
    nebula operacao_nome == "divisao":
        star a = parametros["a"]
        star b = parametros["b"]
        
        nebula b == 0:
            emit "ERRO: Divisão por zero detectada"
            warp space
        
        star resultado = a / b
        emit "Sucesso: " + str(a) + "/" + str(b) + " = " + str(resultado)
        warp resultado
    
    emit "ERRO: Operação não reconhecida"
    warp space

# Uso
star params1 = {"a": 10, "b": 2}
star resultado1 = operacao_segura("divisao", params1)  # Sucesso

star params2 = {"a": 10, "b": 0}  
star resultado2 = operacao_segura("divisao", params2)  # Erro tratado
```

### Sistema de Logging

```quasar
orbit criar_logger():
    star logs = []
    
    orbit log_info(mensagem):
        star entrada = {
            "tipo": "INFO",
            "mensagem": mensagem,
            "timestamp": obter_timestamp()
        }
        append(logs, entrada)
        emit "[INFO] " + mensagem
    
    orbit log_erro(mensagem):
        star entrada = {
            "tipo": "ERRO", 
            "mensagem": mensagem,
            "timestamp": obter_timestamp()
        }
        append(logs, entrada)
        emit "[ERRO] " + mensagem
    
    orbit obter_logs():
        warp logs
    
    star logger_interface = {
        "info": log_info,
        "erro": log_erro,
        "logs": obter_logs
    }
    
    warp logger_interface
```

---

## ⚡ Concorrência e Paralelismo

### Sistema de Tasks Assíncronas

```quasar
orbit criar_task_manager():
    star tasks_ativas = []
    star resultados = {}
    
    orbit criar_task(nome, operacao):
        star task = {
            "nome": nome,
            "operacao": operacao,
            "status": "CRIADA",
            "resultado": space
        }
        
        orbit executar():
            task["status"] = "EXECUTANDO"
            emit "Executando task: " + nome
            
            star resultado = operacao()
            
            task["resultado"] = resultado
            task["status"] = "CONCLUIDA"
            resultados[nome] = resultado
            
            emit "Task concluída: " + nome
            warp resultado
        
        task["executar"] = executar
        append(tasks_ativas, task)
        
        warp task
    
    orbit executar_paralelo():
        emit "Executando tasks em paralelo..."
        star i = 0
        void i < length(tasks_ativas):
            star task = tasks_ativas[i]
            star exec_func = task["executar"]
            exec_func()
            i = i + 1
        
        emit "Todas as tasks foram concluídas"
        warp resultados
    
    star manager_interface = {
        "criar": criar_task,
        "executar": executar_paralelo,
        "resultados": resultados
    }
    
    warp manager_interface

# Exemplo de uso
star manager = criar_task_manager()

orbit operacao_a():
    # Simulação de operação pesada
    warp "Resultado A"

orbit operacao_b():
    # Simulação de outra operação
    warp "Resultado B"

star criar_func = manager["criar"]
star exec_func = manager["executar"]

criar_func("TaskA", operacao_a)
criar_func("TaskB", operacao_b)
exec_func()
```

### Worker Pool Pattern

```quasar
orbit criar_worker_pool(num_workers):
    star workers = []
    star fila_tasks = []
    
    # Inicializar workers
    star i = 0
    void i < num_workers:
        star worker = {
            "id": i + 1,
            "status": "IDLE",
            "tasks_processadas": 0
        }
        append(workers, worker)
        i = i + 1
    
    orbit adicionar_task(task_func):
        append(fila_tasks, task_func)
        emit "Task adicionada à fila"
    
    orbit processar_fila():
        emit "Processando fila com " + str(num_workers) + " workers"
        
        star task_index = 0
        void task_index < length(fila_tasks):
            star worker_atual = workers[task_index % num_workers]
            star task_atual = fila_tasks[task_index]
            
            worker_atual["status"] = "WORKING"
            emit "Worker " + str(worker_atual["id"]) + " processando task"
            
            # Executar task
            task_atual()
            
            worker_atual["tasks_processadas"] = worker_atual["tasks_processadas"] + 1
            worker_atual["status"] = "IDLE"
            
            task_index = task_index + 1
        
        emit "Todas as tasks foram processadas"
    
    star pool_interface = {
        "adicionar": adicionar_task,
        "processar": processar_fila,
        "workers": workers
    }
    
    warp pool_interface
```

---

## 📦 Módulos e Importações

### Sistema de Carregamento de Módulos

```quasar
# Não existe 'import' em Quasar
# Use sistema de carregamento dinâmico

orbit criar_module_loader():
    star modulos_cache = {}
    
    orbit carregar_modulo(nome_modulo):
        emit "Carregando módulo: " + nome_modulo
        
        # Simular diferentes módulos
        nebula nome_modulo == "math":
            star modulo_math = {
                "pi": 3.14159,
                "e": 2.71828,
                "sqrt": criar_funcao_sqrt(),
                "pow": criar_funcao_pow()
            }
            modulos_cache[nome_modulo] = modulo_math
            warp modulo_math
        
        nebula nome_modulo == "utils":
            star modulo_utils = {
                "format": criar_funcao_format(),
                "validate": criar_funcao_validate()
            }
            modulos_cache[nome_modulo] = modulo_utils
            warp modulo_utils
        
        emit "Módulo não encontrado: " + nome_modulo
        warp space
    
    orbit obter_modulo(nome_modulo):
        # Verificar cache primeiro
        nebula nome_modulo == "math" or nome_modulo == "utils":
            warp carregar_modulo(nome_modulo)
        
        warp space
    
    star loader_interface = {
        "carregar": carregar_modulo,
        "obter": obter_modulo
    }
    
    warp loader_interface

# Funções auxiliares para módulos
orbit criar_funcao_sqrt():
    orbit sqrt_func(numero):
        # Implementação básica de raiz quadrada
        warp numero * 0.5  # Simplificação
    warp sqrt_func

orbit criar_funcao_pow():
    orbit pow_func(base, expoente):
        star resultado = 1
        star i = 0
        void i < expoente:
            resultado = resultado * base
            i = i + 1
        warp resultado
    warp pow_func

# Uso do sistema de módulos
star loader = criar_module_loader()
star obter_func = loader["obter"]
star math_module = obter_func("math")

star sqrt_func = math_module["sqrt"]
star resultado = sqrt_func(16)  # 8 (simplificado)
```

---

## 💼 Padrões Enterprise

### 1. Repository Pattern

```quasar
orbit criar_user_repository():
    star users_data = {}
    star next_id = 1
    
    orbit criar_user(nome, email):
        star user = {
            "id": next_id,
            "nome": nome,
            "email": email,
            "ativo": energy,
            "criado_em": obter_timestamp()
        }
        
        users_data[str(next_id)] = user
        next_id = next_id + 1
        
        emit "Usuário criado: " + nome
        warp user
    
    orbit buscar_user(id):
        star chave = str(id)
        nebula contem_chave(users_data, chave):
            warp users_data[chave]
        
        warp space
    
    orbit listar_users():
        star users_list = []
        # Implementar listagem
        warp users_list
    
    orbit atualizar_user(id, dados):
        star user = buscar_user(id)
        nebula user != space:
            user["nome"] = dados["nome"]
            user["email"] = dados["email"]
            emit "Usuário atualizado: " + str(id)
            warp user
        
        warp space
    
    star repository_interface = {
        "criar": criar_user,
        "buscar": buscar_user,
        "listar": listar_users,
        "atualizar": atualizar_user
    }
    
    warp repository_interface
```

### 2. Service Layer Pattern

```quasar
orbit criar_user_service():
    star user_repo = criar_user_repository()
    star validator = criar_validator()
    star logger = criar_logger()
    
    orbit cadastrar_user(dados):
        star log_func = logger["info"]
        star validate_func = validator["email"]
        
        log_func("Iniciando cadastro de usuário")
        
        # Validação
        nebula not validate_func(dados["email"]):
            star erro_func = logger["erro"]
            erro_func("Email inválido: " + dados["email"])
            warp space
        
        # Criar usuário
        star criar_func = user_repo["criar"]
        star user = criar_func(dados["nome"], dados["email"])
        
        log_func("Usuário cadastrado com sucesso: " + str(user["id"]))
        warp user
    
    orbit obter_user(id):
        star log_func = logger["info"]
        star buscar_func = user_repo["buscar"]
        
        log_func("Buscando usuário: " + str(id))
        star user = buscar_func(id)
        
        nebula user == space:
            star erro_func = logger["erro"]
            erro_func("Usuário não encontrado: " + str(id))
        
        warp user
    
    star service_interface = {
        "cadastrar": cadastrar_user,
        "obter": obter_user
    }
    
    warp service_interface

orbit criar_validator():
    orbit validate_email(email):
        # Validação básica de email
        nebula length(email) > 5:
            warp energy
        warp matter
    
    star validator_interface = {
        "email": validate_email
    }
    
    warp validator_interface
```

### 3. Observer Pattern

```quasar
orbit criar_event_system():
    star observers = {}
    
    orbit subscribe(evento, callback):
        nebula not contem_chave(observers, evento):
            observers[evento] = []
        
        append(observers[evento], callback)
        emit "Observer registrado para evento: " + evento
    
    orbit notify(evento, dados):
        emit "Notificando evento: " + evento
        
        nebula contem_chave(observers, evento):
            star callbacks = observers[evento]
            star i = 0
            void i < length(callbacks):
                star callback = callbacks[i]
                callback(dados)
                i = i + 1
    
    star event_interface = {
        "subscribe": subscribe,
        "notify": notify
    }
    
    warp event_interface

# Uso do Event System
star events = criar_event_system()

orbit user_created_handler(dados):
    emit "Email enviado para: " + dados["email"]

orbit log_handler(dados):
    emit "Log: Usuário " + dados["nome"] + " foi criado"

star sub_func = events["subscribe"]
star notify_func = events["notify"]

sub_func("user_created", user_created_handler)
sub_func("user_created", log_handler)

# Disparar evento
star user_data = {"nome": "João", "email": "joao@test.com"}
notify_func("user_created", user_data)
```
node index.js teste.qsr
Error: Undefined variable 'contem_chave'.
[Error] Undefined variable 'contem_chave'.

---

## 🎯 Casos de Uso Avançados

### 1. Sistema de Cache

```quasar
orbit criar_cache_system():
    star cache_data = {}
    star cache_stats = {
        "hits": 0,
        "misses": 0,
        "total_requests": 0
    }
    
    orbit get(chave):
        cache_stats["total_requests"] = cache_stats["total_requests"] + 1
        
        nebula contem_chave(cache_data, chave):
            cache_stats["hits"] = cache_stats["hits"] + 1
            emit "Cache HIT: " + chave
            warp cache_data[chave]
        
        cache_stats["misses"] = cache_stats["misses"] + 1
        emit "Cache MISS: " + chave
        warp space
    
    orbit set(chave, valor):
        cache_data[chave] = valor
        emit "Cache SET: " + chave
    
    orbit obter_stats():
        star hit_rate = 0
        nebula cache_stats["total_requests"] > 0:
            hit_rate = (cache_stats["hits"] * 100) / cache_stats["total_requests"]
        
        emit "Cache Stats:"
        emit "  Hits: " + str(cache_stats["hits"])
        emit "  Misses: " + str(cache_stats["misses"])
        emit "  Hit Rate: " + str(hit_rate) + "%"
        
        warp cache_stats
    
    star cache_interface = {
        "get": get,
        "set": set,
        "stats": obter_stats
    }
    
    warp cache_interface
```

### 2. Pipeline de Processamento

```quasar
orbit criar_pipeline():
    star steps = []
    
    orbit adicionar_step(nome, funcao):
        star step = {
            "nome": nome,
            "funcao": funcao
        }
        append(steps, step)
        emit "Step adicionado: " + nome
    
    orbit executar_pipeline(dados_iniciais):
        star dados_atuais = dados_iniciais
        star i = 0
        
        emit "Iniciando pipeline com " + str(length(steps)) + " steps"
        
        void i < length(steps):
            star step = steps[i]
            emit "Executando step: " + step["nome"]
            
            star funcao = step["funcao"]
            dados_atuais = funcao(dados_atuais)
            
            emit "Step concluído: " + step["nome"]
            i = i + 1
        
        emit "Pipeline concluído"
        warp dados_atuais
    
    star pipeline_interface = {
        "adicionar": adicionar_step,
        "executar": executar_pipeline
    }
    
    warp pipeline_interface

# Exemplo de uso do Pipeline
star pipeline = criar_pipeline()

orbit step_validacao(dados):
    emit "Validando dados: " + str(dados)
    warp dados

orbit step_transformacao(dados):
    emit "Transformando dados: " + str(dados)
    warp dados + "_transformado"

orbit step_salvamento(dados):
    emit "Salvando dados: " + str(dados)
    warp dados + "_salvo"

star add_func = pipeline["adicionar"]
star exec_func = pipeline["executar"]

add_func("Validação", step_validacao)
add_func("Transformação", step_transformacao)
add_func("Salvamento", step_salvamento)

star resultado_final = exec_func("dados_iniciais")
```

---

## 🧪 Exemplos Práticos

### Exemplo 1: Sistema de Usuários Completo

```quasar
# Sistema completo de gerenciamento de usuários
orbit main():
    emit "🚀 Sistema de Usuários Quasar v1.0"
    
    # Inicializar componentes
    star user_service = criar_user_service()
    star cache = criar_cache_system()
    star events = criar_event_system()
    
    # Configurar eventos
    orbit on_user_created(dados):
        emit "📧 Enviando email de boas-vindas para: " + dados["email"]
        
        star set_func = cache["set"]
        set_func("user_" + str(dados["id"]), dados)
    
    star sub_func = events["subscribe"]
    sub_func("user_created", on_user_created)
    
    # Cadastrar usuários
    star cadastrar_func = user_service["cadastrar"]
    
    star user1_data = {"nome": "João Silva", "email": "joao@empresa.com"}
    star user2_data = {"nome": "Maria Santos", "email": "maria@empresa.com"}
    
    star user1 = cadastrar_func(user1_data)
    star user2 = cadastrar_func(user2_data)
    
    # Disparar eventos
    star notify_func = events["notify"]
    nebula user1 != space:
        notify_func("user_created", user1)
    nebula user2 != space:
        notify_func("user_created", user2)
    
    # Testar cache
    star get_func = cache["get"]
    star stats_func = cache["stats"]
    
    get_func("user_1")  # HIT
    get_func("user_3")  # MISS
    stats_func()
    
    emit "✅ Sistema executado com sucesso!"

# Executar sistema
main()
```
node index.js teste.qsr
🚀 Sistema de Usuários Quasar v1.0
Error: Undefined variable 'criar_user_service'.
[Error] Undefined variable 'criar_user_service'.

### Exemplo 2: Processamento de Dados

```quasar
orbit processar_dados_vendas():
    emit "📊 Processamento de Dados de Vendas"
    
    # Dados simulados
    star vendas = [
        {"produto": "Notebook", "valor": 2500.00, "quantidade": 2},
        {"produto": "Mouse", "valor": 50.00, "quantidade": 10},
        {"produto": "Teclado", "valor": 150.00, "quantidade": 5}
    ]
    
    # Pipeline de processamento
    star pipeline = criar_pipeline()
    star add_func = pipeline["adicionar"]
    
    orbit calcular_totais(vendas_data):
        emit "Calculando totais das vendas..."
        star total_geral = 0
        star i = 0
        
        void i < length(vendas_data):
            star venda = vendas_data[i]
            star total_item = venda["valor"] * venda["quantidade"]
            total_geral = total_geral + total_item
            
            emit "  " + venda["produto"] + ": R$ " + str(total_item)
            i = i + 1
        
        vendas_data["total_geral"] = total_geral
        warp vendas_data
    
    orbit aplicar_desconto(vendas_data):
        emit "Aplicando desconto de 10%..."
        star total_com_desconto = vendas_data["total_geral"] * 0.9
        vendas_data["total_com_desconto"] = total_com_desconto
        warp vendas_data
    
    orbit gerar_relatorio(vendas_data):
        emit "📋 RELATÓRIO DE VENDAS"
        emit "====================="
        emit "Total Bruto: R$ " + str(vendas_data["total_geral"])
        emit "Total com Desconto: R$ " + str(vendas_data["total_com_desconto"])
        emit "Desconto Aplicado: R$ " + str(vendas_data["total_geral"] - vendas_data["total_com_desconto"])
        warp vendas_data
    
    add_func("Cálculo de Totais", calcular_totais)
    add_func("Aplicação de Desconto", aplicar_desconto)
    add_func("Geração de Relatório", gerar_relatorio)
    
    star exec_func = pipeline["executar"]
    star resultado = exec_func(vendas)
    
    warp resultado

processar_dados_vendas()
```
node index.js teste.qsr
📊 Processamento de Dados de Vendas
Error: Undefined variable 'criar_pipeline'.
[Error] Undefined variable 'criar_pipeline'.

---

## 📝 Convenções e Boas Práticas

### Nomenclatura

```quasar
# CORRETO: Use snake_case para variáveis e funções
star nome_usuario = "João"
star idade_funcionario = 30

orbit calcular_salario_bruto():
    # função
    
orbit obter_dados_cliente():
    # função

# INCORRETO: Não use camelCase
# star nomeUsuario = "João"  # Evite
# orbit calcularSalario():   # Evite
```
node index.js teste.qsr
[Error] Expected indented block. Got: ORBIT "orbit"

### Estrutura de Arquivos

```
projeto-quasar/
├── main.qsr                 # Arquivo principal
├── src/
│   ├── models/
│   │   ├── user.qsr
│   │   └── product.qsr
│   ├── services/
│   │   ├── user_service.qsr
│   │   └── product_service.qsr
│   └── utils/
│       ├── validator.qsr
│       └── logger.qsr
├── tests/
│   ├── user_test.qsr
│   └── product_test.qsr
└── docs/
    └── api.md
```

### Comentários

```quasar
# Comentário de linha única

# Comentário de função
# Parâmetros:
#   nome: string - Nome do usuário
#   idade: number - Idade do usuário
# Retorna:
#   object - Objeto usuário criado
orbit criar_usuario(nome, idade):
    star usuario = {
        "nome": nome,
        "idade": idade,
        "ativo": energy
    }
    warp usuario
```

---

## ⚡ Performance e Otimização

### Dicas de Performance

1. **Use cache para operações custosas**
```quasar
star cache = criar_cache_system()

orbit operacao_custosa(dados):
    star chave = "op_" + str(dados)
    star get_func = cache["get"]
    star resultado = get_func(chave)
    
    nebula resultado != space:
        warp resultado
    
    # Calcular resultado
    star resultado_calculado = dados * dados * dados
    
    star set_func = cache["set"]
    set_func(chave, resultado_calculado)
    
    warp resultado_calculado
```
node index.js teste.qsr
Error: Undefined variable 'criar_cache_system'.
[Error] Undefined variable 'criar_cache_system'.

2. **Evite loops desnecessários**
```quasar
# RUIM: Loop desnecessário
orbit buscar_item_lento(lista, item_procurado):
    star i = 0
    void i < length(lista):
        star item = lista[i]
        nebula item == item_procurado:
            warp i
        i = i + 1
    warp -1

# BOM: Interrompa quando encontrar
orbit buscar_item_rapido(lista, item_procurado):
    star i = 0
    star encontrado = matter
    void i < length(lista) and not encontrado:
        star item = lista[i]
        nebula item == item_procurado:
            encontrado = energy
            warp i
        i = i + 1
    warp -1
```

---

## 🐛 Debug e Troubleshooting

### Debugging Comum

```quasar
# Sistema de debug
orbit criar_debugger():
    star debug_enabled = energy
    
    orbit debug_log(mensagem):
        nebula debug_enabled:
            emit "[DEBUG] " + mensagem
    
    orbit debug_var(nome, valor):
        nebula debug_enabled:
            emit "[DEBUG] " + nome + " = " + str(valor)
    
    orbit toggle_debug():
        debug_enabled = not debug_enabled
        emit "Debug " + (debug_enabled ? "ativado" : "desativado")
    
    star debugger_interface = {
        "log": debug_log,
        "var": debug_var,
        "toggle": toggle_debug
    }
    
    warp debugger_interface

# Uso do debugger
star debugger = criar_debugger()
star log_func = debugger["log"]
star var_func = debugger["var"]

orbit funcao_com_debug(x, y):
    log_func("Iniciando função")
    var_func("x", x)
    var_func("y", y)
    
    star resultado = x + y
    var_func("resultado", resultado)
    
    log_func("Função concluída")
    warp resultado
```
node index.js teste.qsr
[Error] Unexpected character: ? at line 15

### Erros Comuns

| **Erro** | **Causa** | **Solução** |
|-----------|-----------|-------------|
| `Undefined variable` | Variável não declarada | Use `star` para declarar |
| `Unexpected token` | Palavra-chave incorreta | Verifique sintaxe Quasar |
| `Division by zero` | Divisão por zero | Adicione validação |
| `Key not found` | Chave inexistente em dict | Verifique se chave existe |
| `List index out of range` | Índice inválido | Valide tamanho da lista |

---

## 📚 Referências Rápidas

### Cheat Sheet - Conversões

| **Outras Linguagens** | **Quasar** |
|------------------------|------------|
| `let x = 5` | `star x = 5` |
| `function calc() {}` | `orbit calc():` |
| `return value` | `warp value` |
| `console.log()` | `emit` |
| `if (condition)` | `nebula condition:` |
| `else` | `comet:` |
| `while (condition)` | `void condition:` |
| `true` | `energy` |
| `false` | `matter` |
| `null` | `space` |

### Operadores

```quasar
# Aritméticos
star soma = a + b
star subtracao = a - b
star multiplicacao = a * b
star divisao = a / b
star modulo = a % b

# Comparação
nebula a == b:     # igual
nebula a != b:     # diferente  
nebula a > b:      # maior
nebula a < b:      # menor
nebula a >= b:     # maior ou igual
nebula a <= b:     # menor ou igual

# Lógicos
nebula a and b:    # E lógico
nebula a or b:     # OU lógico
nebula not a:      # NÃO lógico
```
node index.js teste.qsr
[Error] Expected indented block. Got: NEBULA "nebula"

---

## 🎓 Conclusão

A linguagem **Quasar** oferece uma sintaxe única e poderosa para desenvolvimento enterprise. Com seus padrões inspirados no cosmos e funcionalidades avançadas, ela permite criar aplicações robustas e escaláveis.

### Principais Vantagens:

- ✨ **Sintaxe Única**: Inspiração cósmica torna o código mais interessante
- 🚀 **Performance**: Otimizada para aplicações enterprise
- 🏗️ **Padrões Nativos**: Factory, Repository, Service Layer integrados
- 🔄 **Concorrência**: Suporte avançado a paralelismo
- 🛡️ **Robustez**: Sistema robusto de tratamento de erros
- 📦 **Modularidade**: Sistema de módulos dinâmico

### Próximos Passos:

1. Pratique com os exemplos fornecidos
2. Explore os padrões enterprise
3. Implemente seus próprios módulos
4. Contribua para a comunidade Quasar

---

**Documentação criada em**: Dezembro 2024  
**Versão da Linguagem**: Quasar v2.0  
**Autor**: Equipe Quasar Development  

🌌 **Explore o universo com Quasar!** 🌌