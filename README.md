# JPC · Hub da Aliança (K1803)

Site estático público da **JPC** no Kingshot — ranking (só nicks), recados/regras (avisos de chat ≤512 + mails) e ciclo.

**Sem IDs de jogador** e **sem links** para sites de coleta/intel.

## Gerar (no projeto Kingshot)

```bash
python rodar.py alianca --publico
```

Isso regenera `pages/index.html` e sincroniza este repositório (`My Projects/JPC`).

## GitHub Pages

- Org: [jpc-alliance](https://github.com/jpc-alliance)
- Repo: [JPC](https://github.com/jpc-alliance/JPC)
- Settings → Pages → Deploy from branch `main` / root
- URL: https://jpc-alliance.github.io/JPC/

A versão **completa** (com IDs) fica só local em `Kingshot/saida/alianca_jpc.html` e **não** sobe neste repo.
