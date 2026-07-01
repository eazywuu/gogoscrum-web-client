<script>
import utils from '@/utils/util.js'

export default {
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
      srcPrefix: 'https://view.officeapps.live.com/op/view.aspx?src=',
    }
  },
  created() {},
  mounted() {
    console.log('Trying to view Office file:', this.file.url)
  },
  methods: {},
}
</script>

<template>
  <div class="office-viewer">
    <el-dialog
      v-model="dialogVisible"
      :title="file.name"
      top="5vh"
      :fullscreen="isInMobile"
      :draggable="true"
      width="960px"
      @close="$emit('close')"
    >
      <iframe :src="`${srcPrefix}${file.url}`" />
    </el-dialog>
  </div>
</template>

<style lang="less">
.office-viewer {
  .el-dialog__body {
    height: 78vh;
    overflow: scroll;
    padding-top: 0;
    padding-bottom: 10px;
  }

  iframe {
    width: 100%;
    height: calc(78vh - 10px);
    border: none;
  }
}
</style>
