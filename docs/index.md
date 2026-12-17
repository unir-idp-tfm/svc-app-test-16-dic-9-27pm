# app-test-16-dic-9-27pm

test 16 diciembre 9:27pm

| | |
|---|---|
| **Propietario** | `group:default/delivery` |
| **Ciclo de vida** | `experimental` |
| **Repositorio** | [unir-idp-tfm/svc-app-test-16-dic-9-27pm](https://github.com/unir-idp-tfm/svc-app-test-16-dic-9-27pm) |
| **Imagen** | `ghcr.io/unir-idp-tfm/svc-app-test-16-dic-9-27pm` |
| **URL** | <https://app-test-16-dic-9-27pm.idp-tfm.duckdns.org> |

Aplicación web en **Next.js** (App Router y TypeScript) generada desde el
*golden path* del portal. Incluye desde el primer commit:

- Código de partida con un endpoint de salud en `/api/health`.
- Métricas de Prometheus en `/metrics` con las cuatro señales doradas, un panel en Grafana
  y su tarjeta en la ficha del portal (ver [Observabilidad](observabilidad.md)).
- `Dockerfile` multietapa con salida *standalone* y usuario sin privilegios.
- Integración continua en GitHub Actions: lint, tipos, build, imagen en GHCR
  y actualización del repositorio GitOps.
- Manifiestos de Kubernetes y *Application* de Argo CD en
  [`idp-gitops`](https://github.com/unir-idp-tfm/idp-gitops/tree/main/apps/app-test-16-dic-9-27pm).
- Registro en el catálogo y esta documentación en TechDocs.
