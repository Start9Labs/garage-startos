import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'
import { copyFile, lstat, rm } from 'node:fs/promises'
import { garageToml } from '../fileModels/garage.toml'
import { sdk } from '../sdk'
import { randomToken } from '../utils'

export const v_2_6_0_1 = VersionInfo.of({
  version: '2.6.0:1',
  releaseNotes: {
    en_US:
      "Garage's configuration and account files moved to a separate volume. No action is required.",
    es_ES:
      'Los archivos de configuración y de cuentas de Garage se trasladaron a un volumen separado. No se requiere ninguna acción.',
    de_DE:
      'Die Konfigurations- und Kontodateien von Garage wurden in ein separates Volume verschoben. Keine Aktion erforderlich.',
    pl_PL:
      'Pliki konfiguracji i kont Garage przeniesiono do osobnego woluminu. Nie jest wymagane żadne działanie.',
    fr_FR:
      'Les fichiers de configuration et de comptes de Garage ont été déplacés vers un volume séparé. Aucune action n’est requise.',
  },
  migrations: {
    up: async ({ effects }) => {
      const toml = sdk.volumes.main.subpath('garage.toml')
      if ((await lstat(toml).catch(() => null))?.isFile()) {
        await copyFile(toml, sdk.volumes.config.subpath('garage.toml'))
      }
      for (const f of ['garage.toml', 'passwd', 'group']) {
        await rm(sdk.volumes.main.subpath(f), { force: true })
      }
      if (!(await garageToml.read((c) => c.admin.metrics_token).once())) {
        await garageToml.merge(effects, {
          admin: { metrics_token: randomToken() },
        })
      }
    },
    down: IMPOSSIBLE,
  },
})
