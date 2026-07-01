<script>
import VuePdfEmbed from 'vue-pdf-embed'
import utils from '@/utils/util.js'

export default {
  components: {
    VuePdfEmbed,
  },
  props: {
    file: {
      type: Object,
      default: () => {
        return {}
      },
    },
  },
  emits: ['closed'],
  data() {
    return {
      isInMobile: utils.isInMobile(),
      dialogVisible: true,
    }
  },
  created() {},
  mounted() {},
  methods: {},
}
</script>

<template>
  <el-dialog
    v-model="dialogVisible"
    :title="file.name"
    top="5vh"
    :fullscreen="isInMobile"
    :draggable="true"
    class="pdf-viewer-dialog"
    width="960px"
    @close="$emit('close')"
  >
    <VuePdfEmbed :source="file.url" />
  </el-dialog>
</template>

<style lang="less">
.pdf-viewer-dialog {
  .el-dialog__body {
    height: 78vh;
    overflow: scroll;
    padding-top: 0;
    padding-bottom: 5px;
  }

  .vue-pdf-embed > div {
    margin: 20px 0;
    box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px;
  }
}
</style>
