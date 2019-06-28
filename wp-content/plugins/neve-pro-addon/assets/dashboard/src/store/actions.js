/* global neveProData */
/* jshint esversion: 6 */
import Vue from 'vue'
import VueResource from 'vue-resource'

Vue.use(VueResource)

const saveOptions = function ({commit, state}, component) {
  state.loading = true
  commit('clearToast')
  component.toggleLoading()
  Vue.http({
    url: neveProData.apiRoot + '/save_options',
    method: 'POST',
    headers: {'X-WP-Nonce': neveProData.nonce},
    params: {
      'req': 'Save Options'
    },
    body: state.options,
    responseType: 'json',
    emulateJSON: true
  }).then(function (response) {
    state.loading = false
    state.currentModuleChanging = null
    if (response.body.success) {
      state.toast = {
        'message': response.body.message,
        'type': 'success'
      }
      console.log('%c Options Saved.', 'color: #59B278')
    } else {
      component.resetModule()
      state.loading = false
      state.currentModuleChanging = null
      state.toast = {
        'message': response.body.message,
        'type': 'error-toast'
      }
    }
  }).catch(function (error) {
    component.resetModule()
    state.loading = false
    state.currentModuleChanging = null
    state.toast = {
      'message': error.body.message,
      'type': 'error-toast'
    }
    console.log('%c Could Not Save Options.', 'color: #E7602A')
  })
}

export default {
  saveOptions
}
