import debug from 'debug'
import videojs from 'video.js'
import { ResolutionMenuItem } from './resolution-menu-item'

const debugLogger = debug('peertube:player:resolution-menu-button')

const Menu = videojs.getComponent('Menu')
const MenuButton = videojs.getComponent('MenuButton')
class ResolutionMenuButton extends MenuButton {
  labelEl_: HTMLElement

  constructor (player: videojs.Player, options?: videojs.MenuButtonOptions) {
    super(player, options)

    this.controlText('Quality')

    player.peertubeResolutions().on('resolutions-added', () => this.update())
    player.peertubeResolutions().on('resolutions-removed', () => this.update())

    // For parent
    player.peertubeResolutions().on('resolutions-changed', () => {
      setTimeout(() => this.trigger('label-updated'))
    })
  }

  createEl () {
    const el = super.createEl()

    this.labelEl_ = videojs.dom.createEl('div', {
      className: 'vjs-resolution-value'
    }) as HTMLElement

    el.appendChild(this.labelEl_)

    return el
  }

  updateARIAAttributes () {
    this.el().setAttribute('aria-label', 'Quality')
  }

  createMenu () {
    const menu: videojs.Menu = new Menu(this.player_, { menuButton: this })
    const resolutions = this.player().peertubeResolutions().getResolutions()

    for (const r of resolutions) {
      const label = r.label === '0p'
        ? this.player().localize('Audio-only')
        : r.label

      const component = new ResolutionMenuItem(
        this.player_,
        {
          id: r.id + '',
          resolutionId: r.id,
          label,
          selected: r.selected
        }
      )

      menu.addItem(component)
    }

    return menu
  }

  update () {
    super.update()

    this.trigger('menu-changed')
  }

  buildCSSClass () {
    return super.buildCSSClass() + ' vjs-resolution-button'
  }

  buildWrapperCSSClass () {
    return 'vjs-resolution-control ' + super.buildWrapperCSSClass()
  }

  private buildQualities () {
    const resolutions = this.player().peertubeResolutions().getResolutions()

    debugLogger('Building qualities', { resolutions, children: this.menu.children().map(c => c.id()) })

    // Cleaning up old resolutions
    for (const child of this.menu.children() as ResolutionMenuItem[]) {
      // Back button
      if (child.resolutionId === undefined) {
        continue
      }

      // Resolution stil exists
      if (resolutions.find(r => r.id === child.resolutionId)) {
        continue
      }

      debugLogger('Removing resolution ' + child.resolutionId)
      this.menu.removeChild(child)
    }

    // Building new resolutions
    for (const r of resolutions) {
      // Child already exists
      const existing = this.menu.children().find((c: ResolutionMenuItem) => c.resolutionId === r.id) as ResolutionMenuItem

      if (existing) {
        existing.selected(r.selected)

        continue
      }

      const label = r.label === '0p'
        ? this.player().localize('Audio-only')
        : r.label

      const component = new ResolutionMenuItem(
        this.player_,
        {
          id: r.id + '',
          resolutionId: r.id,
          label,
          selected: r.selected
        }
      )

      debugLogger('Adding resolution ' + component.resolutionId)

      this.menu.addItem(component)
    }

    this.trigger('menu-changed')
  }
}

videojs.registerComponent('ResolutionMenuButton', ResolutionMenuButton)
